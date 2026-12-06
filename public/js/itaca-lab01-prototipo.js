// Prototipo del Laboratorio 01 · Equivalencia de estímulos (espacio ITACA). Un solo motor con dos modos,
// según data-modo en la página:
//   · "clase" (zona docente): Leo lo proyecta y lo conduce con el teclado o el control remoto.
//   · "alumno": cada alumno lo repite a su ritmo después de la demostración, con otros estímulos.
// Nada avanza solo: se avanza con el botón "Siguiente", el teclado o el control remoto.
// Estructura (la del experimento original de Leo): mostrar → practicar → pregunta a la clase → ronda nueva y
// revelación paso a paso, y después la red crece con un grupo más.
// Especificación: docs/itaca/contenido/01-equivalencia.md, página "1 · El experimento".
// Respeta la CSP de la web: sin onclick, sin scripts ni estilos en línea.
//
// Teclas: → / espacio / AvPág avanzar · ← / RePág paso anterior · 1 2 3 elegir · F pantalla completa
//         I índice · N notas · R reiniciar · Esc cerrar paneles.
// Rondas de práctica largas (cada combinación dos veces): añade ?largo a la dirección.
(() => {
  'use strict';

  const escena = document.querySelector('[data-lab01]');
  if (!escena) return;

  const REPS = new URLSearchParams(location.search).has('largo') ? 2 : 1;
  const ALUMNO = escena.dataset.modo === 'alumno';
  // Texto según el modo: a la clase (plural) o al alumno (tú).
  const t = (clase, alumno) => (ALUMNO ? alumno : clase);
  const SVGNS = 'http://www.w3.org/2000/svg';
  const ABORT = Symbol('abort');

  // ---------- Estímulos ----------
  // Figuras abstractas (provisionales, se reemplazan por las de Claude Design) y sílabas sin significado.
  // El número indica la clase: A1, B1, C1 y D1 terminan siendo "lo mismo".
  // Clase: A y C son figuras, B y D sílabas. Alumno: al revés, y con estímulos que no se vieron en clase.
  const ESTIMULOS_CLASE = {
    A1: { nombre: 'figura espiral', d: 'M20 20 m-3 0 a3 3 0 1 1 6 0 a6 6 0 1 1 -12 0 a9 9 0 1 1 18 0 a12 12 0 1 1 -24 0' },
    A2: { nombre: 'figura ondulada', d: 'M5 24 Q12 6 20 20 T35 16' },
    A3: { nombre: 'figura de reloj de arena', d: 'M10 8 H30 L10 32 H30 Z' },
    C1: { nombre: 'figura de asterisco', d: 'M7 20 H33 M20 7 V33 M11 11 L29 29' },
    C2: { nombre: 'figura de rombo con línea', d: 'M20 5 L35 20 L20 35 L5 20 Z M20 13 V27' },
    C3: { nombre: 'figura de arco', d: 'M8 33 V16 A12 12 0 0 1 32 16 V33' },
  };
  const SILABAS_CLASE = { B1: 'VEK', B2: 'ZOF', B3: 'DAJ', D1: 'PIM', D2: 'TUK', D3: 'NOF' };
  const ESTIMULOS_ALUMNO = {
    B1: { nombre: 'figura de tres círculos', d: 'M8 14 a5 5 0 1 0 10 0 a5 5 0 1 0 -10 0 M22 14 a5 5 0 1 0 10 0 a5 5 0 1 0 -10 0 M15 27 a5 5 0 1 0 10 0 a5 5 0 1 0 -10 0' },
    B2: { nombre: 'figura de escalera', d: 'M6 33 V25 H14 V17 H22 V9 H32' },
    B3: { nombre: 'figura de cuadrado abierto', d: 'M28 11 H9 V31 H31 V19' },
    D1: { nombre: 'figura de hexágono', d: 'M13 7 H27 L34 20 L27 33 H13 L6 20 Z' },
    D2: { nombre: 'figura de lazo', d: 'M8 31 C8 6 32 6 32 18 C32 30 14 30 14 20 C14 12 26 12 26 34' },
    D3: { nombre: 'figura de cúpula', d: 'M6 28 A14 14 0 0 1 34 28 Z' },
  };
  const SILABAS_ALUMNO = { A1: 'TAV', A2: 'MUB', A3: 'KEF', C1: 'NUZ', C2: 'BEX', C3: 'YAF' };
  const FIGURAS = ALUMNO ? ESTIMULOS_ALUMNO : ESTIMULOS_CLASE;
  const SILABAS = ALUMNO ? SILABAS_ALUMNO : SILABAS_CLASE;
  // Qué hay en cada grupo, para los textos: "figura" o "sílaba".
  const tipo = (g) => (FIGURAS[`${g}1`] ? 'figura' : 'sílaba');
  const tipos = (g) => `${tipo(g)}s`;
  const nombre = (id) => SILABAS[id] || `la ${FIGURAS[id].nombre}`;
  const PISTA_ELEGIR = t('La clase elige: 1, 2 o 3', 'Elige tu respuesta');
  const CLASES = [1, 2, 3];

  const estado = { registro: [], conjuntos: ['A', 'B'], entrenadas: [] };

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

  // Texto con **negritas**.
  function rt(texto, tag = 'p', clase = 'diapo-texto') {
    // Las flechas no se separan de sus letras al cortar la línea.
    const partes = texto.replace(/ → /g, ' → ').split(/\*\*(.+?)\*\*/g);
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

  function crearEstimulo(id, extraClase = '') {
    if (FIGURAS[id]) {
      const s = svg('svg', { viewBox: '0 0 40 40', width: '100%', height: '100%', 'aria-hidden': 'true', focusable: 'false' });
      s.append(svg('path', { d: FIGURAS[id].d, class: 'estimulo__trazo' }));
      return el('span', { class: `estimulo estimulo--figura ${extraClase}`, role: 'img', 'aria-label': FIGURAS[id].nombre }, s);
    }
    return el('span', { class: `estimulo estimulo--silaba ${extraClase}`, text: SILABAS[id] });
  }

  // ---------- Esqueleto de la escena ----------
  const boton = (texto, tecla, accion) => {
    const b = el('button', { type: 'button', class: 'esc-btn', 'aria-keyshortcuts': tecla, text: texto });
    b.addEventListener('click', accion);
    return b;
  };
  const pasoTexto = el('span', { class: 'esc-paso' });
  const btnPantalla = boton('Pantalla completa (F)', 'F', () => pantallaCompleta());
  const barra = el(
    'div',
    { class: 'esc-barra' },
    el('p', { class: 'esc-titulo' }, el('span', { class: 'esc-lab', text: 'Lab 01 · Equivalencia' }), pasoTexto),
    el(
      'div',
      { class: 'esc-acciones' },
      // El alumno no necesita índice ni notas; la pantalla completa solo si el navegador la permite.
      ALUMNO ? null : [boton('Índice (I)', 'I', () => alternar(indice)), boton('Notas (N)', 'N', () => alternar(notas))],
      escena.requestFullscreen ? btnPantalla : null,
    ),
  );
  const lienzo = el('div', { class: 'esc-lienzo', 'aria-live': 'polite' });
  const pista = el('span', { class: 'esc-pista' });
  const contadorPasos = el('span', { class: 'esc-contador' });
  const btnSiguiente = el('button', { type: 'button', class: 'esc-siguiente', hidden: true, text: 'Siguiente →' });
  btnSiguiente.addEventListener('click', () => avanzar());
  const pie = el('div', { class: 'esc-pie' }, contadorPasos, pista, btnSiguiente);
  const notas = el('aside', { class: 'esc-notas', hidden: true, 'aria-label': 'Notas para quien presenta' });
  const indice = el('nav', { class: 'esc-indice', hidden: true, 'aria-label': 'Índice de pasos' });
  escena.replaceChildren(barra, lienzo, pie, notas, indice);

  function alternar(panel) {
    const abrir = panel.hidden;
    notas.hidden = true;
    indice.hidden = true;
    panel.hidden = !abrir;
    if (abrir && panel === indice) indice.querySelector('.esc-indice__actual')?.focus();
  }

  function pantallaCompleta() {
    if (document.fullscreenElement) document.exitFullscreen();
    else escena.requestFullscreen?.();
  }
  document.addEventListener('fullscreenchange', () => {
    btnPantalla.textContent = document.fullscreenElement ? 'Salir de pantalla completa (F)' : 'Pantalla completa (F)';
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
      const t = setTimeout(() => {
        temporizadores.delete(t);
        listo();
      }, ms);
      temporizadores.add(t);
    });
  function despues(ms, fn) {
    const t = setTimeout(() => {
      temporizadores.delete(t);
      fn();
    }, ms);
    temporizadores.add(t);
  }
  function abortarTodo() {
    for (const p of pendientes) p.rechazar(ABORT);
    pendientes.clear();
    for (const t of temporizadores) clearTimeout(t);
    temporizadores.clear();
    avance = null;
    manejadorTecla = null;
    btnSiguiente.hidden = true;
  }

  function esperarAvance(texto = '→ o espacio para seguir') {
    return cancelable((listo) => {
      avance = listo;
      pista.textContent = texto;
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
      notas.hidden = true;
      indice.hidden = true;
      return;
    }
    if (!indice.hidden) return; // en el índice, las teclas sirven para elegir un paso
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
    else if (l === 'i' && !ALUMNO) alternar(indice);
    else if (l === 'n' && !ALUMNO) alternar(notas);
    else if (l === 'r') reiniciar();
  });

  // ---------- Ensayos ----------
  function crearRonda(relaciones, reps = 1) {
    const base = [];
    for (const r of relaciones)
      for (const k of CLASES)
        for (let i = 0; i < reps; i++) base.push({ muestra: r.m + k, correcta: r.c + k, conjunto: r.c, tipo: r.tipo });
    let orden = barajar(base);
    for (let intento = 0; intento < 300; intento++) {
      if (orden.every((t, i) => i === 0 || t.muestra !== orden[i - 1].muestra)) break;
      orden = barajar(base);
    }
    const posiciones = barajar(orden.map((_, i) => i % 3));
    return orden.map((t, i) => {
      const comparaciones = barajar(CLASES.map((k) => t.conjunto + k).filter((id) => id !== t.correcta));
      comparaciones.splice(posiciones[i], 0, t.correcta);
      return { ...t, comparaciones };
    });
  }

  function puntos(total, hechos, conColor) {
    return el(
      'ol',
      { class: 'puntos', 'aria-label': `Ensayo ${hechos.length + 1} de ${total}` },
      Array.from({ length: total }, (_, i) => {
        let c = 'punto';
        if (i < hechos.length) c += conColor ? (hechos[i] ? ' punto--bien' : ' punto--mal') : ' punto--hecho';
        else if (i === hechos.length) c += ' punto--actual';
        return el('li', { class: c });
      }),
    );
  }

  function presentarEnsayo(t, opts) {
    return cancelable((listo) => {
      const muestra = crearEstimulo(t.muestra, 'estimulo--muestra');
      const feedback = el('p', { class: 'ensayo-feedback', 'aria-live': 'polite' });
      const botones = t.comparaciones.map((id, i) => {
        const b = el('button', { type: 'button', class: 'opcion', 'aria-keyshortcuts': String(i + 1) }, crearEstimulo(id), el('span', { class: 'opcion-tecla', text: String(i + 1) }));
        b.addEventListener('click', () => elegir(i));
        return b;
      });
      const caja = el(
        'div',
        { class: 'ensayo' },
        el('div', { class: 'ensayo-cabecera' }, el('p', { class: 'diapo-etiqueta', text: opts.etiqueta }), puntos(opts.total, opts.hechos, opts.feedback)),
        el('div', { class: 'ensayo-muestra' }, muestra),
        el('p', { class: 'ensayo-pregunta', text: '¿Cuál es igual a este?' }),
        el('div', { class: 'opciones' }, botones),
        feedback,
      );
      mostrar(caja);
      pista.textContent = PISTA_ELEGIR;
      const inicio = performance.now();
      let respondido = false;
      function elegir(i) {
        if (respondido) return;
        respondido = true;
        manejadorTecla = null;
        botones.forEach((b) => (b.disabled = true));
        listo({
          eleccion: t.comparaciones[i],
          latencia: performance.now() - inicio,
          caja,
          muestra,
          feedback,
          boton: botones[i],
          correcto: botones[t.comparaciones.indexOf(t.correcta)],
        });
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

  // Dibuja una línea animada de la muestra a una opción, dentro de la caja del ensayo.
  function trazar(caja, desde, hasta, tipo) {
    const base = caja.getBoundingClientRect();
    const a = desde.getBoundingClientRect();
    const b = hasta.getBoundingClientRect();
    const x1 = a.left + a.width / 2 - base.left;
    const y1 = a.bottom - base.top + 4;
    const x2 = b.left + b.width / 2 - base.left;
    const y2 = b.top - base.top - 6;
    const s = svg('svg', { class: 'trazo-capa', width: base.width, height: base.height, viewBox: `0 0 ${base.width} ${base.height}`, 'aria-hidden': 'true' });
    const largo = Math.hypot(x2 - x1, y2 - y1);
    const linea = svg('line', { x1, y1, x2, y2, class: `trazo trazo--${tipo}`, 'stroke-dasharray': largo, 'stroke-dashoffset': largo });
    s.append(linea);
    caja.append(s);
    requestAnimationFrame(() => requestAnimationFrame(() => linea.classList.add('trazo--dibujado')));
  }

  async function ejecutarRonda(ensayos, opts) {
    const resultados = [];
    for (let i = 0; i < ensayos.length; i++) {
      const t = ensayos[i];
      const r = await presentarEnsayo(t, { ...opts, total: ensayos.length, hechos: resultados.map((x) => x.acierto) });
      const acierto = r.eleccion === t.correcta;
      const reg = { fase: opts.fase, tipo: t.tipo, muestra: t.muestra, correcta: t.correcta, eleccion: r.eleccion, acierto, latencia: Math.round(r.latencia) };
      estado.registro.push(reg);
      resultados.push(reg);
      if (opts.feedback) {
        if (acierto) {
          r.boton.classList.add('opcion--bien');
          trazar(r.caja, r.muestra, r.boton, 'bien');
          r.feedback.textContent = '¡Correcto!';
          r.feedback.classList.add('ensayo-feedback--bien');
        } else {
          r.boton.classList.add('opcion--mal');
          r.correcto.classList.add('opcion--correcta');
          trazar(r.caja, r.muestra, r.correcto, 'correcta');
          r.feedback.textContent = 'No. Era esta.';
          r.feedback.classList.add('ensayo-feedback--mal');
        }
        await esperar(acierto ? 1200 : 2300);
      } else {
        r.boton.classList.add('opcion--elegida');
        await esperar(500);
      }
      mostrar();
      await esperar(250);
    }
    return resultados;
  }

  // ---------- La red ----------
  const POS_X = { A: 70, B: 210, C: 350, D: 490 };
  const POS_Y = { 1: 80, 2: 235, 3: 390 };
  const R = 26;
  const ORDEN = ['A', 'B', 'C', 'D'];

  function resultadosNuevas() {
    const m = new Map();
    for (const r of estado.registro) if (r.tipo !== 'entrenada' && r.tipo !== 'transformacion') m.set(`${r.muestra}>${r.correcta}`, r.acierto);
    return m;
  }

  // Devuelve el SVG y un mapa de líneas por clave ("A1>B1") para animarlas.
  function dibujarRed({ ocultar = new Set(), bandasVisibles = false } = {}) {
    const visibles = ORDEN.filter((c) => estado.conjuntos.includes(c));
    const ancho = POS_X[visibles[visibles.length - 1]] + 70;
    const s = svg('svg', { viewBox: `0 0 ${ancho} 470`, class: 'red', role: 'img', 'aria-label': 'Red de relaciones entre los estímulos' });
    const defs = svg('defs');
    for (const [id, clase] of [
      ['m-entrenada', 'red-punta--entrenada'],
      ['m-derivada', 'red-punta--derivada'],
      ['m-fallo', 'red-punta--fallo'],
    ]) {
      const mk = svg('marker', { id, viewBox: '0 0 10 10', refX: '9', refY: '5', markerWidth: '15', markerHeight: '15', markerUnits: 'userSpaceOnUse', orient: 'auto' });
      mk.append(svg('path', { d: 'M0 0 L10 5 L0 10 z', class: clase }));
      defs.append(mk);
    }
    s.append(defs);

    const capaBandas = svg('g');
    const capaLineas = svg('g');
    const capaNodos = svg('g');
    s.append(capaBandas, capaLineas, capaNodos);
    const nuevas = resultadosNuevas();
    const lineas = new Map();
    const bandas = [];
    const estilo = (ok) => (ok ? ['red-linea--derivada', 'url(#m-derivada)'] : ['red-linea--fallo', 'url(#m-fallo)']);
    const agregar = (clave, nodo) => {
      if (ocultar.has(clave)) nodo.classList.add('red-oculta');
      lineas.set(clave, nodo);
      capaLineas.append(nodo);
    };

    for (const k of CLASES) {
      const y = POS_Y[k];
      const banda = svg('rect', { x: 26, y: y - 50, width: ancho - 52, height: 100, rx: 50, class: `red-banda red-banda--${k}${bandasVisibles ? '' : ' red-oculta'}` });
      const etiqueta = svg('text', { x: ancho - 40, y: y + 44, 'text-anchor': 'end', class: `red-banda__texto${bandasVisibles ? '' : ' red-oculta'}` });
      etiqueta.textContent = `Clase ${k}`;
      capaBandas.append(banda, etiqueta);
      bandas.push(banda, etiqueta);

      for (let i = 0; i < visibles.length; i++)
        for (let j = i + 1; j < visibles.length; j++) {
          const X = visibles[i];
          const Y = visibles[j];
          const x1 = POS_X[X];
          const x2 = POS_X[Y];
          const ida = `${X}${k}>${Y}${k}`;
          const vuelta = `${Y}${k}>${X}${k}`;
          const entrenada = estado.entrenadas.some(([m, c]) => m === X && c === Y);

          if (entrenada) {
            agregar(ida, svg('line', { x1: x1 + R, y1: y - 5, x2: x2 - R - 2, y2: y - 5, class: 'red-linea red-linea--entrenada', 'marker-end': 'url(#m-entrenada)' }));
            if (nuevas.has(vuelta)) {
              const [clase, punta] = estilo(nuevas.get(vuelta));
              agregar(vuelta, svg('line', { x1: x2 - R, y1: y + 6, x2: x1 + R + 2, y2: y + 6, class: `red-linea ${clase}`, 'marker-end': punta }));
            }
            continue;
          }
          const dir = X === 'A' ? -1 : 1;
          const altura = Y === 'D' && X === 'A' ? 42 : 26;
          const curva = (desde, hasta, extra) => {
            const h = (altura + extra) * dir;
            const sx = desde + Math.sign(hasta - desde) * R * 0.7;
            const ex = hasta - Math.sign(hasta - desde) * R * 0.75;
            return `M${sx} ${y + dir * R * 0.7} Q${(desde + hasta) / 2} ${y + h * 2} ${ex} ${y + dir * R * 0.75}`;
          };
          if (nuevas.has(ida)) {
            const [clase, punta] = estilo(nuevas.get(ida));
            agregar(ida, svg('path', { d: curva(x1, x2, 0), class: `red-linea ${clase}`, 'marker-end': punta }));
          }
          if (nuevas.has(vuelta)) {
            const [clase, punta] = estilo(nuevas.get(vuelta));
            agregar(vuelta, svg('path', { d: curva(x2, x1, 9), class: `red-linea ${clase}`, 'marker-end': punta }));
          }
        }

      for (const c of visibles) {
        const id = c + k;
        const x = POS_X[c];
        const g = svg('g', { class: 'red-nodo' });
        g.append(svg('circle', { cx: x, cy: y, r: R }));
        if (FIGURAS[id]) {
          g.append(svg('path', { d: FIGURAS[id].d, transform: `translate(${x - 15} ${y - 15}) scale(0.75)`, class: 'red-nodo__figura' }));
        } else {
          const t = svg('text', { x, y: y + 5, 'text-anchor': 'middle', class: 'red-nodo__silaba' });
          t.textContent = SILABAS[id];
          g.append(t);
        }
        capaNodos.append(g);
      }
    }
    return {
      svg: s,
      lineas,
      mostrarLinea: (clave) => lineas.get(clave)?.classList.remove('red-oculta'),
      mostrarBandas: () => bandas.forEach((b) => b.classList.remove('red-oculta')),
    };
  }

  function leyenda() {
    const item = (clase, texto) => el('li', {}, el('span', { class: `leyenda__muestra ${clase}`, 'aria-hidden': 'true' }), texto);
    return el(
      'ul',
      { class: 'leyenda' },
      item('leyenda__muestra--entrenada', 'Enseñada'),
      item('leyenda__muestra--derivada', 'Sin enseñar: acierto'),
      item('leyenda__muestra--fallo', 'Sin enseñar: error'),
    );
  }

  function animarNumero(nodo, de, a, ms = 900) {
    const inicio = performance.now();
    const paso = (ahora) => {
      const t = Math.min(1, (ahora - inicio) / ms);
      nodo.textContent = String(Math.round(de + (a - de) * (1 - (1 - t) ** 3)));
      if (t < 1) requestAnimationFrame(paso);
    };
    requestAnimationFrame(paso);
  }

  function cifras(ensenadas, sinEnsenar) {
    const nSin = el('strong', { text: String(sinEnsenar) });
    const nodo = el(
      'div',
      { class: 'cifras' },
      el('div', { class: 'cifra' }, el('strong', { text: String(ensenadas) }), el('span', { text: 'enseñadas' })),
      el('div', { class: 'cifra cifra--destacada' }, nSin, el('span', { text: 'salen sin enseñar' })),
    );
    return { nodo, animar: (a, ms) => animarNumero(nSin, Number(nSin.textContent), a, ms) };
  }

  function listaRespuestas(res) {
    const ok = res.filter((r) => r.acierto).length;
    return el(
      'div',
      { class: 'respuestas' },
      el('p', { class: 'respuestas-total', text: `Aciertos en la ronda: ${ok} de ${res.length}` }),
      el(
        'ul',
        { class: res.length > 9 ? 'respuestas-lista respuestas-lista--densa' : 'respuestas-lista' },
        res.map((r) =>
          el(
            'li',
            { class: r.acierto ? 'respuesta--bien' : 'respuesta--mal' },
            crearEstimulo(r.muestra, 'estimulo--chico'),
            el('span', { class: 'igual', text: '=' }),
            crearEstimulo(r.eleccion, 'estimulo--chico'),
            el('span', { class: 'respuesta-marca', text: r.acierto ? '✓' : '✗' }),
          ),
        ),
      ),
    );
  }

  function concepto(texto) {
    return el('div', { class: 'concepto concepto--oculto' }, rt(texto, 'p', 'concepto-texto'));
  }
  const mostrarNodo = (n) => n.classList.remove('concepto--oculto');

  // Diagrama de grupos: flechas sólidas para lo que se enseñó y discontinuas con "?" para lo que se pregunta.
  function diagrama({ grupos, ensenadas = [], preguntadas = [] }) {
    const paso = 150;
    const ancho = paso * (grupos.length - 1) + 140;
    const y = 70;
    const X = (g) => 70 + paso * grupos.indexOf(g);
    const s = svg('svg', { viewBox: `0 0 ${ancho} 250`, class: 'diagrama', role: 'img', 'aria-label': 'Qué se enseñó y qué se pregunta' });
    const defs = svg('defs');
    for (const [id, clase] of [
      ['d-ens', 'diag-punta--ens'],
      ['d-preg', 'diag-punta--preg'],
    ]) {
      const mk = svg('marker', { id, viewBox: '0 0 10 10', refX: '9', refY: '5', markerWidth: '6', markerHeight: '6', orient: 'auto-start-reverse' });
      mk.append(svg('path', { d: 'M0 0 L10 5 L0 10 z', class: clase }));
      defs.append(mk);
    }
    s.append(defs);
    for (const [a, b] of ensenadas) {
      s.append(svg('line', { x1: X(a) + 36, y1: y, x2: X(b) - 38, y2: y, class: 'diag-ens', 'marker-end': 'url(#d-ens)' }));
      const t = svg('text', { x: (X(a) + X(b)) / 2, y: y - 14, 'text-anchor': 'middle', class: 'diag-texto' });
      t.textContent = 'enseñada';
      s.append(t);
    }
    for (const { de, a, doble } of preguntadas) {
      const dist = Math.abs(grupos.indexOf(a) - grupos.indexOf(de));
      const h = 50 + 30 * (dist - 1);
      const xm = (X(de) + X(a)) / 2;
      const attrs = { d: `M${X(de)} ${y + 32} Q${xm} ${y + 32 + h * 2} ${X(a)} ${y + 32}`, class: 'diag-preg', 'marker-end': 'url(#d-preg)' };
      if (doble) attrs['marker-start'] = 'url(#d-preg)';
      s.append(svg('path', attrs));
      s.append(svg('circle', { cx: xm, cy: y + 32 + h, r: 13, class: 'diag-pregunta-fondo' }));
      const t = svg('text', { x: xm, y: y + 32 + h + 6, 'text-anchor': 'middle', class: 'diag-pregunta' });
      t.textContent = '?';
      s.append(t);
    }
    for (const g of grupos) {
      s.append(svg('rect', { x: X(g) - 34, y: y - 30, width: 68, height: 60, rx: 14, class: 'diag-caja' }));
      const t = svg('text', { x: X(g), y: y + 11, 'text-anchor': 'middle', class: 'diag-letra' });
      t.textContent = g;
      s.append(t);
    }
    return s;
  }

  function tablaPares(m, c, ocultas = false) {
    const filas = CLASES.map((k) =>
      el('div', { class: `pares-fila${ocultas ? ' pares-fila--oculta' : ''}` }, crearEstimulo(m + k, 'estimulo--grande'), el('span', { class: 'igual', text: '=' }), crearEstimulo(c + k, 'estimulo--grande')),
    );
    const nodo = el('div', { class: 'pares' }, el('div', { class: 'pares-fila pares-cabecera' }, el('span', { text: `Grupo ${m}` }), el('span'), el('span', { text: `Grupo ${c}` })), filas);
    return { nodo, filas };
  }

  function graficoCrecimiento() {
    const datos = [3, 4, 5, 10];
    const max = 81;
    const escala = 300 / max;
    const s = svg('svg', { viewBox: '0 0 470 250', class: 'crecimiento', role: 'img', 'aria-label': 'Con 3, 4, 5 y 10 grupos se enseñan 2, 3, 4 y 9 combinaciones por clase, y salen sin enseñar 4, 9, 16 y 81.' });
    const barras = [];
    const encabezado = svg('text', { x: 0, y: 16, class: 'crec-titulo' });
    encabezado.textContent = 'Por clase, según el número de grupos';
    s.append(encabezado);
    datos.forEach((n, i) => {
      const y = 40 + i * 52;
      const nombre = svg('text', { x: 0, y: y + 20, class: 'crec-nombre' });
      nombre.textContent = `${n} grupos`;
      const b1 = svg('rect', { x: 90, y, width: Math.max(4, (n - 1) * escala), height: 16, class: 'crec-barra crec-barra--ensenadas' });
      const b2 = svg('rect', { x: 90, y: y + 20, width: Math.max(4, (n - 1) ** 2 * escala), height: 16, class: 'crec-barra crec-barra--sin' });
      const t1 = svg('text', { x: 96 + Math.max(4, (n - 1) * escala), y: y + 13, class: 'crec-valor' });
      t1.textContent = String(n - 1);
      const t2 = svg('text', { x: 96 + Math.max(4, (n - 1) ** 2 * escala), y: y + 33, class: 'crec-valor crec-valor--sin' });
      t2.textContent = String((n - 1) ** 2);
      s.append(nombre, b1, b2, t1, t2);
      barras.push(b1, b2);
    });
    const ley = el('p', { class: 'crec-leyenda' }, el('span', { class: 'crec-muestra crec-muestra--ensenadas' }), ' enseñadas  ', el('span', { class: 'crec-muestra crec-muestra--sin' }), ' salen sin enseñar');
    return {
      nodo: el('div', { class: 'crec' }, s, ley),
      crecer: () => barras.forEach((b, i) => despues(i * 120, () => b.classList.add('crec-barra--crecida'))),
    };
  }

  // ---------- Bloques de pasos ----------
  async function pasoMostrar(m, c, intro) {
    const { nodo, filas } = tablaPares(m, c, true);
    diapo({ etiqueta: 'Mostrar', titulo: `Grupo ${m} = grupo ${c}`, cuerpo: [intro], extra: nodo });
    for (const f of filas) {
      await esperarAvance('→ mostrar la siguiente combinación');
      f.classList.remove('pares-fila--oculta');
    }
    await esperarAvance('→ a practicar');
  }

  async function pasoPracticar(m, c) {
    const etiqueta = `Practicar ${m} → ${c}`;
    for (;;) {
      const res = await ejecutarRonda(crearRonda([{ m, c, tipo: 'entrenada' }], REPS), { etiqueta, feedback: true, fase: `practica-${m}${c}` });
      const ok = res.filter((r) => r.acierto).length;
      if (ok === res.length) break;
      diapo({ etiqueta, titulo: `${ok} de ${res.length}. Repasemos.`, cuerpo: ['Para seguir hay que acertar toda la ronda.'], extra: tablaPares(m, c).nodo });
      await esperarAvance('→ otra ronda');
    }
    estado.entrenadas.push([m, c]);
    const claves = CLASES.map((k) => `${m}${k}>${c}${k}`);
    const red = dibujarRed({ ocultar: new Set(claves) });
    diapo({ etiqueta, titulo: 'Ronda completa', cuerpo: [`${t('Aprendimos', 'Aprendiste')} **${m} → ${c}**. Así va la red:`], extra: el('div', { class: 'red-marco' }, red.svg, leyenda()), clase: 'diapo--red' });
    claves.forEach((cl, i) => despues(300 + i * 350, () => red.mostrarLinea(cl)));
    await esperarAvance();
  }

  async function pasoPregunta({ titulo, texto, diagramaCfg }) {
    diapo({ etiqueta: t('Pregunta a la clase', 'Antes de seguir, piénsalo'), titulo, cuerpo: [texto], extra: diagrama(diagramaCfg), clase: 'diapo--pregunta' });
    await esperarAvance('→ empezar la ronda');
  }

  // Revelación con una flecha nueva por clic (rondas al revés).
  async function revelarUnaPorUna(res, { titulo, ensenadas, sinAntes, sinDespues, textoConcepto }) {
    const claves = res.map((r) => `${r.muestra}>${r.correcta}`);
    const red = dibujarRed({ ocultar: new Set(claves) });
    const cif = cifras(ensenadas, sinAntes);
    const con = concepto(textoConcepto);
    diapo({ etiqueta: '¿Qué pasó?', titulo, extra: el('div', { class: 'revelar' }, el('div', { class: 'revelar-texto' }, listaRespuestas(res), cif.nodo, con), el('div', { class: 'red-marco' }, red.svg, leyenda())), clase: 'diapo--red' });
    for (const cl of [...claves].sort((a, b) => a[1] - b[1])) {
      await esperarAvance('→ mostrar la siguiente flecha');
      red.mostrarLinea(cl);
    }
    await esperarAvance('→ ¿cómo se llama esto?');
    cif.animar(sinDespues);
    mostrarNodo(con);
    await esperarAvance();
  }

  async function revelarEquivalencia(res) {
    const claves = res.map((r) => `${r.muestra}>${r.correcta}`);
    const red = dibujarRed({ ocultar: new Set(claves) });
    const cif = cifras(6, 6);
    const con1 = concepto('**Transitividad:** si A = B y B = C, entonces A = C. **Equivalencia:** y también al revés, C = A.');
    const con2 = concepto('Cada fila ya es una **clase de equivalencia**: sus miembros funcionan como si fueran lo mismo.');
    diapo({
      etiqueta: '¿Qué pasó?',
      titulo: 'A y C nunca estuvieron juntos',
      extra: el('div', { class: 'revelar' }, el('div', { class: 'revelar-texto' }, listaRespuestas(res), cif.nodo, con1, con2), el('div', { class: 'red-marco' }, red.svg, leyenda())),
      clase: 'diapo--red',
    });
    let claseActual = 0;
    const resaltar = (k, clave) => {
      if (claseActual === k) red.lineas.get(clave)?.classList.add('red-linea--camino');
    };
    for (const k of CLASES) {
      await esperarAvance(`→ el camino de la clase ${k}`);
      claseActual = k;
      red.lineas.forEach((n) => n.classList.remove('red-linea--camino'));
      // Si se avanzó rápido, las clases anteriores quedan completas.
      CLASES.filter((j) => j < k).forEach((j) => [`A${j}>C${j}`, `C${j}>A${j}`].forEach(red.mostrarLinea));
      resaltar(k, `A${k}>B${k}`);
      despues(600, () => resaltar(k, `B${k}>C${k}`));
      despues(1300, () => red.mostrarLinea(`A${k}>C${k}`));
      despues(1700, () => red.mostrarLinea(`C${k}>A${k}`));
    }
    await esperarAvance('→ ¿cómo se llama esto?');
    red.lineas.forEach((n) => n.classList.remove('red-linea--camino'));
    cif.animar(12);
    mostrarNodo(con1);
    await esperarAvance('→ juntar las clases');
    red.mostrarBandas();
    mostrarNodo(con2);
    await esperarAvance();
  }

  async function revelarFinal(res) {
    const claves = res.map((r) => `${r.muestra}>${r.correcta}`);
    const red = dibujarRed({ ocultar: new Set(claves) });
    const cif = cifras(9, 12);
    const con = concepto('Con **3 combinaciones nuevas** aparecieron **15** que nadie enseñó. Cada clase ahora tiene 4 miembros.');
    diapo({
      etiqueta: '¿Qué pasó?',
      titulo: 'Solo enseñamos C → D',
      extra: el('div', { class: 'revelar' }, el('div', { class: 'revelar-texto' }, listaRespuestas(res), cif.nodo, con), el('div', { class: 'red-marco' }, red.svg, leyenda())),
      clase: 'diapo--red',
    });
    await esperarAvance('→ encender la red');
    const orden = barajar(claves);
    orden.forEach((cl, i) => despues(i * 150, () => red.mostrarLinea(cl)));
    cif.animar(27, orden.length * 150);
    await esperarAvance('→ juntar las clases');
    red.mostrarBandas();
    mostrarNodo(con);
    await esperarAvance();
  }

  async function pasoRonda({ etiqueta, fase, relaciones, revelar }) {
    const res = await ejecutarRonda(crearRonda(relaciones, 1), { etiqueta, feedback: false, fase });
    await revelar(res);
  }

  // ---------- Los pasos ----------
  const AB = ['A', 'B'];
  const BC = ['B', 'C'];
  const CD = ['C', 'D'];

  // Relaciones que se prueban en cada ronda sin consecuencias.
  const RONDAS = {
    'reves-BA': [{ m: 'B', c: 'A', tipo: 'simetria' }],
    'reves-CB': [{ m: 'C', c: 'B', tipo: 'simetria' }],
    'equivalencia-AC': [
      { m: 'A', c: 'C', tipo: 'transitividad' },
      { m: 'C', c: 'A', tipo: 'equivalencia' },
    ],
    'red-D': [
      { m: 'D', c: 'C', tipo: 'simetria' },
      { m: 'B', c: 'D', tipo: 'transitividad' },
      { m: 'D', c: 'B', tipo: 'equivalencia' },
      { m: 'A', c: 'D', tipo: 'transitividad' },
      { m: 'D', c: 'A', tipo: 'equivalencia' },
    ],
  };

  const PASOS = [
    {
      parte: 'Inicio',
      nombre: 'Portada',
      conjuntos: ['A', 'B'],
      entrenadas: [],
      notas: 'Presenta el experimento: van a aprender algunas combinaciones arbitrarias entre figuras y sílabas, y después veremos qué pasa con combinaciones que nadie enseñó. Pide a la clase que no tome notas: que lo vivan.',
      async ejecutar() {
        diapo({
          etiqueta: 'Laboratorio 01',
          titulo: 'Equivalencia de estímulos',
          cuerpo: [
            t(
              'Vamos a aprender algunas combinaciones entre figuras y sílabas. Después veremos qué pasa con combinaciones que **nadie enseñó**.',
              'Ya lo viste en clase. Ahora hazlo tú, a tu ritmo y con **figuras y sílabas nuevas**. Primero aprenderás algunas combinaciones; después verás qué pasa con las que **nadie te enseñó**.',
            ),
          ],
          extra: el('div', { class: 'portada-estimulos' }, ['A1', 'B2', 'C3', 'D1'].map((id) => crearEstimulo(id, 'estimulo--grande'))),
          clase: 'diapo--portada',
        });
        await esperarAvance('→ empezar');
      },
    },
    {
      parte: 'Parte 1 · Tres grupos',
      nombre: 'Mostrar A = B',
      conjuntos: ['A', 'B'],
      entrenadas: [],
      notas: 'Muestra las tres combinaciones una a una y nómbralas en voz alta: "la espiral es igual a VEK". Insiste en que son arbitrarias: las decidimos nosotros.',
      ejecutar: () => pasoMostrar('A', 'B', `Cada ${tipo('A')} del grupo A es igual a una ${tipo('B')} del grupo B. ${t('Mírenlas bien.', 'Míralas bien.')}`),
    },
    {
      parte: 'Parte 1 · Tres grupos',
      nombre: 'Practicar A → B',
      conjuntos: ['A', 'B'],
      entrenadas: [],
      notas: 'La clase dice el número de la opción y tú presionas 1, 2 o 3. Si se equivocan, la correcta se marca sola y se repite la ronda hasta acertarla completa. Al final se dibuja la red: esto es lo único que les enseñamos.',
      ejecutar: () => pasoPracticar('A', 'B'),
    },
    {
      parte: 'Parte 1 · Tres grupos',
      nombre: 'Pregunta: ¿y al revés?',
      conjuntos: ['A', 'B'],
      entrenadas: [AB],
      notas: 'Pregunta en voz alta: "¿Qué creen que pasará si mostramos la sílaba y piden la figura? Esto nunca lo practicamos". Pide que levanten la mano quienes creen que van a responder al azar.',
      ejecutar: () =>
        pasoPregunta({
          titulo: '¿Y si lo preguntamos al revés?',
          texto: `Enseñamos **A → B**. Ahora mostraremos la ${tipo('B')} y pediremos la ${tipo('A')}: **B → A**. Esto nunca lo enseñamos. ${t('¿Qué creen que pasará?', '¿Qué crees que pasará?')}`,
          diagramaCfg: { grupos: ['A', 'B'], ensenadas: [AB], preguntadas: [{ de: 'B', a: 'A' }] },
        }),
    },
    {
      parte: 'Parte 1 · Tres grupos',
      nombre: 'Ronda al revés B → A',
      fase: 'reves-BA',
      conjuntos: ['A', 'B'],
      entrenadas: [AB],
      notas: 'Durante la ronda no hay "correcto" ni "incorrecto": se ve todo al final. En la revelación, cada clic enciende una flecha: "esta nunca se la enseñamos". Al final aparece el nombre: simetría.',
      ejecutar: () =>
        pasoRonda({
          etiqueta: 'Ronda al revés B → A',
          fase: 'reves-BA',
          relaciones: RONDAS['reves-BA'],
          revelar: (res) =>
            revelarUnaPorUna(res, {
              titulo: 'Nunca enseñamos esta dirección',
              ensenadas: 3,
              sinAntes: 0,
              sinDespues: 3,
              textoConcepto: 'Esto se llama **simetría**: si A = B, entonces B = A. Nadie lo enseñó.',
            }),
        }),
    },
    {
      parte: 'Parte 1 · Tres grupos',
      nombre: 'Mostrar B = C',
      conjuntos: ['A', 'B', 'C'],
      entrenadas: [AB],
      notas: 'Un grupo nuevo. Fíjate en que solo conectamos B con C: A y C nunca aparecerán juntos.',
      ejecutar: () => pasoMostrar('B', 'C', `Un grupo nuevo: cada ${tipo('B')} del grupo B es igual a una ${tipo('C')} del grupo C.`),
    },
    {
      parte: 'Parte 1 · Tres grupos',
      nombre: 'Practicar B → C',
      conjuntos: ['A', 'B', 'C'],
      entrenadas: [AB],
      notas: 'Igual que antes. Al final, la red ya muestra dos tramos enseñados: A → B y B → C.',
      ejecutar: () => pasoPracticar('B', 'C'),
    },
    {
      parte: 'Parte 1 · Tres grupos',
      nombre: 'Pregunta: ¿al revés otra vez?',
      conjuntos: ['A', 'B', 'C'],
      entrenadas: [AB, BC],
      notas: 'Ahora probablemente ya lo esperan. Pregunta si alguien cambió su apuesta respecto a la primera vez.',
      ejecutar: () =>
        pasoPregunta({
          titulo: '¿Y al revés otra vez?',
          texto: 'Enseñamos **B → C**. ¿Qué pasará si preguntamos **C → B**?',
          diagramaCfg: { grupos: ['A', 'B', 'C'], ensenadas: [AB, BC], preguntadas: [{ de: 'C', a: 'B' }] },
        }),
    },
    {
      parte: 'Parte 1 · Tres grupos',
      nombre: 'Ronda al revés C → B',
      fase: 'reves-CB',
      conjuntos: ['A', 'B', 'C'],
      entrenadas: [AB, BC],
      notas: 'Misma dinámica que la primera ronda al revés. Es simetría otra vez.',
      ejecutar: () =>
        pasoRonda({
          etiqueta: 'Ronda al revés C → B',
          fase: 'reves-CB',
          relaciones: RONDAS['reves-CB'],
          revelar: (res) =>
            revelarUnaPorUna(res, {
              titulo: 'Otra vez al revés, sin enseñarlo',
              ensenadas: 6,
              sinAntes: 3,
              sinDespues: 6,
              textoConcepto: 'Otra vez **simetría**: si B = C, entonces C = B.',
            }),
        }),
    },
    {
      parte: 'Parte 1 · Tres grupos',
      nombre: 'Pregunta: ¿A con C?',
      conjuntos: ['A', 'B', 'C'],
      entrenadas: [AB, BC],
      notas: 'Este es el momento clave. Remarca que A y C nunca estuvieron en la misma pantalla. "¿Cómo podrían saber cuál va con cuál?"',
      ejecutar: () =>
        pasoPregunta({
          titulo: 'A y C nunca estuvieron juntos',
          texto: 'Enseñamos **A → B** y **B → C**. ¿Podremos responder **A → C**, y también **C → A**?',
          diagramaCfg: { grupos: ['A', 'B', 'C'], ensenadas: [AB, BC], preguntadas: [{ de: 'A', a: 'C', doble: true }] },
        }),
    },
    {
      parte: 'Parte 1 · Tres grupos',
      nombre: 'Ronda de la equivalencia',
      fase: 'equivalencia-AC',
      conjuntos: ['A', 'B', 'C'],
      entrenadas: [AB, BC],
      notas: 'En la revelación, cada clic muestra el camino de una clase: A → B, luego B → C, y aparece el atajo A ↔ C. Di: "lo sacaron pasando por B". Después nombra transitividad y equivalencia, y junta las clases: cada fila es una clase de equivalencia.',
      ejecutar: () =>
        pasoRonda({
          etiqueta: 'Ronda de la equivalencia',
          fase: 'equivalencia-AC',
          relaciones: RONDAS['equivalencia-AC'],
          revelar: revelarEquivalencia,
        }),
    },
    {
      parte: 'Parte 2 · La red crece',
      nombre: '¿Un grupo más?',
      conjuntos: ['A', 'B', 'C'],
      entrenadas: [AB, BC],
      notas: 'Anticipa: vamos a enseñar solo tres combinaciones nuevas. Pide que adivinen cuántas aparecerán sin enseñar.',
      async ejecutar() {
        const red = dibujarRed({ bandasVisibles: true });
        diapo({
          etiqueta: 'Parte 2',
          titulo: '¿Y si agregamos un grupo más?',
          cuerpo: [`Enseñaremos solo **tres combinaciones nuevas**. ${t('¿Cuántas creen', '¿Cuántas crees')} que aparecerán sin enseñarlas?`],
          extra: el('div', { class: 'red-marco' }, red.svg, leyenda()),
          clase: 'diapo--red',
        });
        await esperarAvance();
      },
    },
    {
      parte: 'Parte 2 · La red crece',
      nombre: 'Mostrar C = D',
      conjuntos: ['A', 'B', 'C', 'D'],
      entrenadas: [AB, BC],
      notas: 'El grupo D solo se conecta con C.',
      ejecutar: () => pasoMostrar('C', 'D', `El último grupo: cada ${tipo('C')} del grupo C es igual a una ${tipo('D')} del grupo D.`),
    },
    {
      parte: 'Parte 2 · La red crece',
      nombre: 'Practicar C → D',
      conjuntos: ['A', 'B', 'C', 'D'],
      entrenadas: [AB, BC],
      notas: 'Igual que las prácticas anteriores.',
      ejecutar: () => pasoPracticar('C', 'D'),
    },
    {
      parte: 'Parte 2 · La red crece',
      nombre: 'Pregunta: ¿D con todos?',
      conjuntos: ['A', 'B', 'C', 'D'],
      entrenadas: [AB, BC, CD],
      notas: 'Señala el diagrama: solo hay una flecha enseñada hacia D, pero preguntaremos D con todos los grupos y en las dos direcciones.',
      ejecutar: () =>
        pasoPregunta({
          titulo: '¿D con todos los demás?',
          texto: 'Solo enseñamos **C → D**. Ahora preguntaremos D con todos los grupos, en las dos direcciones.',
          diagramaCfg: {
            grupos: ['A', 'B', 'C', 'D'],
            ensenadas: [AB, BC, CD],
            preguntadas: [
              { de: 'D', a: 'C' },
              { de: 'B', a: 'D', doble: true },
              { de: 'A', a: 'D', doble: true },
            ],
          },
        }),
    },
    {
      parte: 'Parte 2 · La red crece',
      nombre: 'Ronda final',
      fase: 'red-D',
      conjuntos: ['A', 'B', 'C', 'D'],
      entrenadas: [AB, BC, CD],
      notas: 'Son 15 ensayos: puedes ir rápido. En la revelación, un clic enciende toda la red en cascada y el contador salta de 12 a 27. Luego se juntan las clases, ahora con cuatro miembros.',
      ejecutar: () =>
        pasoRonda({
          etiqueta: 'Ronda final',
          fase: 'red-D',
          relaciones: RONDAS['red-D'],
          revelar: revelarFinal,
        }),
    },
    {
      parte: 'Cierre',
      nombre: 'Enseñamos poco, apareció mucho',
      conjuntos: ['A', 'B', 'C', 'D'],
      entrenadas: [AB, BC, CD],
      notas: 'El mensaje final: lo enseñado crece de uno en uno; lo que aparece sin enseñar crece al cuadrado. Conecta con el lenguaje: así un niño aprende palabras sin que le enseñen cada combinación. Desde aquí puedes volver a tus diapositivas.',
      async ejecutar() {
        const red = dibujarRed({ bandasVisibles: true });
        const n = el('strong', { class: 'cierre-sin', text: '0' });
        const graf = graficoCrecimiento();
        diapo({
          etiqueta: 'Cierre',
          titulo: 'Enseñamos poco. Apareció mucho.',
          extra: el(
            'div',
            { class: 'cierre' },
            el('p', { class: 'cierre-cifra' }, el('strong', { text: '9' }), ' enseñadas → ', n, ' salen sin enseñar'),
            el('div', { class: 'cierre-cuerpo' }, el('div', { class: 'red-marco' }, red.svg), graf.nodo),
          ),
          clase: 'diapo--red',
        });
        animarNumero(n, 0, 27, 1400);
        despues(400, graf.crecer);
        await esperarAvance('→ adelanto del laboratorio 04');
      },
    },
    {
      parte: 'Cierre',
      nombre: 'Adelanto: la función viaja',
      fase: 'funcion',
      conjuntos: ['A', 'B', 'C', 'D'],
      entrenadas: [AB, BC, CD],
      notas: 'Un gancho breve para el lab 04. Pregunta a la clase cuál figura evitarían y elige la que diga la mayoría. No lo expliques a fondo: queda para la transformación de funciones.',
      async ejecutar() {
        diapo({
          etiqueta: 'Adelanto · Laboratorio 04',
          titulo: 'Un dato nuevo',
          extra: el('p', { class: 'diapo-funcion' }, crearEstimulo('D1', 'estimulo--grande'), el('span', { text: 'hace perder 10 puntos.' })),
        });
        await esperarAvance();
        const opciones = barajar(['A1', 'A2', 'A3']);
        const elegida = await cancelable((listo) => {
          const botones = opciones.map((id, i) => {
            const b = el('button', { type: 'button', class: 'opcion', 'aria-keyshortcuts': String(i + 1) }, crearEstimulo(id), el('span', { class: 'opcion-tecla', text: String(i + 1) }));
            b.addEventListener('click', () => listo(id));
            return b;
          });
          diapo({ etiqueta: 'Adelanto · Laboratorio 04', titulo: `¿Cuál de estas ${tipos('A')} ${t('evitarían', 'evitarías')}?`, extra: el('div', { class: 'opciones' }, botones) });
          pista.textContent = PISTA_ELEGIR;
          manejadorTecla = (e) => {
            const i = Number(e.key) - 1;
            if (i >= 0 && i < 3) {
              e.preventDefault();
              manejadorTecla = null;
              listo(opciones[i]);
              return true;
            }
            return false;
          };
        });
        estado.registro.push({ fase: 'funcion', tipo: 'transformacion', muestra: 'D1', correcta: 'A1', eleccion: elegida, acierto: elegida === 'A1', latencia: 0 });
        diapo({
          etiqueta: 'Adelanto · Laboratorio 04',
          titulo: 'La función viaja por la red',
          cuerpo: [
            elegida === 'A1'
              ? `${t('Eligieron', 'Elegiste')} evitar esta ${tipo('A')}. Nunca ${t('dijimos', 'te dijimos')} nada de ella: solo que ${nombre('D1')} hace perder puntos. Pero está en la **misma clase** que ${nombre('D1')}.`
              : `Mucha gente evita esta ${tipo('A')}, aunque nunca se relacionó con perder puntos: solo está en la **misma clase** que ${nombre('D1')}.`,
            'Esto se llama **transformación de funciones**, y lo veremos en el laboratorio 04.',
          ],
          extra: el('p', { class: 'diapo-funcion' }, crearEstimulo('D1', 'estimulo--grande'), el('span', { class: 'igual', text: '=' }), crearEstimulo('A1', 'estimulo--grande')),
        });
        await esperarAvance('→ terminar');
        if (ALUMNO) {
          const otraVez = el('button', { type: 'button', class: 'esc-siguiente', text: 'Empezar de nuevo' });
          otraVez.addEventListener('click', () => reiniciar());
          diapo({ etiqueta: 'Fin', titulo: 'Fin del experimento', cuerpo: ['Puedes repetirlo cuando quieras: el orden de los ensayos cambia cada vez.'], extra: el('p', {}, otraVez) });
        } else {
          diapo({ etiqueta: 'Fin', titulo: 'Fin del experimento', cuerpo: ['R para empezar de nuevo · I para ir a cualquier paso · ← para volver'] });
        }
        pista.textContent = '';
      },
    },
  ];

  // ---------- Recorrido ----------
  let actual = 0;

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
      estado.conjuntos = [...p.conjuntos];
      estado.entrenadas = p.entrenadas.map((x) => [...x]);
      pasoTexto.textContent = `${p.parte} · ${p.nombre}`;
      contadorPasos.textContent = `${i + 1} / ${PASOS.length}`;
      notas.replaceChildren(el('p', { class: 'esc-notas__titulo', text: `Notas · ${p.nombre}` }), el('p', { text: p.notas }));
      dibujarIndice();
      try {
        await p.ejecutar();
      } catch (e) {
        if (e === ABORT) return;
        throw e;
      }
    }
  }

  function irA(i) {
    abortarTodo();
    // Al volver a un paso, se olvidan sus respuestas y las de los pasos siguientes.
    const fasesPosteriores = new Set(PASOS.slice(i).map((p) => p.fase).filter(Boolean));
    estado.registro = estado.registro.filter((r) => !fasesPosteriores.has(r.fase));
    // Al saltar hacia adelante, las rondas que nadie respondió cuentan como acertadas,
    // para que la red se vea completa si se retoma la clase a mitad de camino.
    for (const p of PASOS.slice(0, i)) {
      if (!RONDAS[p.fase] || estado.registro.some((r) => r.fase === p.fase)) continue;
      for (const r of RONDAS[p.fase])
        for (const k of CLASES)
          estado.registro.push({ fase: p.fase, tipo: r.tipo, muestra: r.m + k, correcta: r.c + k, eleccion: r.c + k, acierto: true, latencia: 0, supuesto: true });
    }
    setTimeout(() => correr(i), 0);
  }

  function reiniciar() {
    estado.registro = [];
    irA(0);
  }

  correr(0);
})();
