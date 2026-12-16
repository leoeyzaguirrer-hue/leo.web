// Laboratorio 06 · Coherencia (espacio ITACA). Un solo motor con dos modos, según data-modo:
//   · "clase" (zona docente, /itaca/docente/lab-06): Leo lo proyecta y lo conduce con el teclado o el control remoto.
//   · "alumno" (página 1 del laboratorio): cada alumno lo repite a su ritmo, con otros estímulos.
// Nada avanza solo: se avanza con el botón "Siguiente", el teclado o el control remoto.
// Especificación: docs/itaca/contenido/06-coherencia.md, página "1 · El experimento" (17 pasos y notas de desarrollo).
// Base: el motor del lab 02 (public/js/itaca-lab02-experimento.js): misma escena, mismas teclas, mismo recorrido.
// Lo propio de este lab: tarea ambigua SIN retroalimentación (solo "Registrado"), dos puertas con pago, y fichas que
// llegan a la red de Ignacio (o de Renata, en la versión del alumno).
// Respeta la CSP: sin onclick, sin scripts ni estilos en línea (los estilos se asignan por CSSOM).
// Estilos: src/styles/itaca-lab01.css (estructura común), itaca-lab02.css (frases, red) e itaca-lab06.css (lo propio).
// Solo el alumno guarda algo en su navegador (su paso y sus respuestas); el docente no guarda nada.
//
// Teclas: → / espacio / AvPág / Enter avanzar · ← / RePág paso anterior · 1 a 5 elegir · F pantalla completa
//         I índice · N notas · P pausa (alumno) · R reiniciar · Esc cerrar paneles.
(() => {
  'use strict';

  const escena = document.querySelector('[data-lab06]');
  if (!escena) return;

  const ALUMNO = escena.dataset.modo === 'alumno';
  const t = (clase, alumno) => (ALUMNO ? alumno : clase);
  const SVGNS = 'http://www.w3.org/2000/svg';
  const ABORT = Symbol('abort');
  const QUIETO = window.matchMedia?.('(prefers-reduced-motion: reduce)').matches;

  // ---------- Estímulos ----------
  // Clase: TAVO · MIRK · SEPA, dibujos azules y naranjas, la red de Ignacio (la del laboratorio original).
  // Alumno: BOLU · KRESA · FINDO, dibujos verdes y morados, la red de Renata.
  const CFG = ALUMNO
    ? {
        cajas: ['BOLU', 'KRESA', 'FINDO'],
        colores: [
          { id: 'c1', nombre: 'verde', borde: 'borde liso' },
          { id: 'c2', nombre: 'morado', borde: 'borde punteado' },
        ],
        persona: 'Renata',
        edad: 29,
        genero: 'f',
        red: ['SOY ABURRIDA', 'NADIE ME ESCUCHA', 'SOBRO EN TODAS PARTES'],
        corta: 'soy aburrida',
        // Tres experiencias que no encajan. Opciones: [le cambia el sentido, deja que cuente]. Agrieta: qué frase se agrieta
        // si deja que cuente (Villatte et al., 2016: cambiar el sentido de lo que no encaja; Hayes, Strosahl y Wilson, 2014:
        // lo nuevo se suma y no borra lo anterior).
        experiencias: [
          { texto: 'Me invitaron a una cena.', opciones: ['Me invitaron por lástima.', 'Quizás sí quieren que esté.'], agrieta: 2 },
          { texto: 'Alguien se rió con algo que conté.', opciones: ['Se rió por educación.', 'Quizás no soy tan aburrida.'], agrieta: 0 },
          { texto: 'Una amiga me pidió un consejo.', opciones: ['Me lo pidió porque no tenía a nadie más.', 'Quizás sí me escuchan.'], agrieta: 1 },
        ],
        ambigua: 'Hoy en la reunión nadie comentó lo que dije.',
        ambiguaOpciones: ['Esto muestra que ya encajo mejor.', 'Esto pasa porque lo que digo no le importa a nadie.', 'Esto no tiene nada que ver conmigo.'],
        regla: 'Mejor no hablar: total, nadie escucha.',
        reglaConducta: 'en las reuniones se queda callada, aunque tenga algo que decir',
        ciclo: ['«Soy aburrida»', 'Se queda callada', 'Nadie le habla', '«Ves, nadie me escucha»'],
        terapeuta1: 'Pero te invitaron a una cena: eso demuestra que no eres aburrida.',
        terapeuta2: 'Cuando aparece «soy aburrida», ¿qué haces después? ¿Eso te acerca a lo que te importa?',
        rebote: 'Me invitaron a una cena.',
      }
    : {
        cajas: ['TAVO', 'MIRK', 'SEPA'],
        colores: [
          { id: 'c1', nombre: 'azul', borde: 'borde liso' },
          { id: 'c2', nombre: 'naranja', borde: 'borde punteado' },
        ],
        persona: 'Ignacio',
        edad: 34,
        genero: 'm',
        red: ['SOY INÚTIL', 'SIEMPRE FALLO', 'NADIE ME QUIERE'],
        corta: 'soy inútil',
        experiencias: [
          { texto: 'Aprobé el examen.', opciones: ['Fue solo suerte.', 'Quizás no soy tan inútil.'], agrieta: 0 },
          { texto: 'Alguien me elogió sinceramente.', opciones: ['Lo dicen porque no me conocen de verdad.', 'Quizás alguien sí me valora.'], agrieta: 2 },
          { texto: 'Me fue bien en algo importante.', opciones: ['Es una excepción, ya me irá mal después.', 'Quizás no siempre fallo.'], agrieta: 1 },
        ],
        ambigua: 'Hoy no salió ni bien ni mal.',
        ambiguaOpciones: ['Esto demuestra que estoy mejorando.', 'Esto es solo la calma antes del fracaso.', 'Esto no tiene nada que ver conmigo.'],
        regla: 'No hay que confiar cuando algo parece tranquilo.',
        reglaConducta: 'cuando todo va bien, se prepara para lo peor y no disfruta nada',
        ciclo: ['«Soy inútil»', 'No se presenta al ascenso', 'No lo ascienden', '«Ves, siempre fallo»'],
        terapeuta1: 'Pero aprobaste el examen: eso demuestra que no eres inútil.',
        terapeuta2: 'Cuando aparece «soy inútil», ¿qué haces después? ¿Eso te acerca a lo que te importa?',
        rebote: 'Aprobé el examen.',
      };
  const [CA, CB, CC] = CFG.cajas;
  const P = CFG.persona;
  const ESTRATEGIAS = ['sentido', 'cuenta'];
  const NOMBRE_ESTRATEGIA = { sentido: 'Le cambia el sentido', cuenta: 'Deja que cuente' };

  // Seis dibujos: círculo, línea y triángulo, cada uno en los dos colores. Orden fijo de la especificación.
  const FORMAS = {
    circulo: { nombre: 'círculo', svg: () => [svg('circle', { cx: 20, cy: 20, r: 12.5, class: 'fig6__forma' })] },
    linea: { nombre: 'línea', svg: () => [svg('path', { d: 'M8 32 L32 8', class: 'fig6__forma fig6__forma--linea' })] },
    triangulo: { nombre: 'triángulo', svg: () => [svg('path', { d: 'M20 6.5 L33.5 31 H6.5 Z', class: 'fig6__forma' })] },
  };
  const DIBUJOS = [
    { forma: 'circulo', color: 0 },
    { forma: 'linea', color: 1 },
    { forma: 'triangulo', color: 0 },
    { forma: 'circulo', color: 1 },
    { forma: 'linea', color: 0 },
    { forma: 'triangulo', color: 1 },
  ];
  const nombreDibujo = (d) => `${FORMAS[d.forma].nombre} ${CFG.colores[d.color].nombre}, ${CFG.colores[d.color].borde}`;

  // ---------- Íconos ----------
  const ICONOS = {
    check: ['m5 12.5 4.5 4.5L19 7.5'],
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
    for (const [k, v] of Object.entries(attrs)) if (v != null) n.setAttribute(k, v);
    return n;
  }
  function svgTexto(attrs, texto) {
    const n = svg('text', attrs);
    n.textContent = texto;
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
  // Un dibujo de la parte 1. tam: 'grande' | 'medio' | 'chico'.
  function figura(d, tam = 'medio') {
    const s = svg('svg', { viewBox: '0 0 40 40', width: '100%', height: '100%', 'aria-hidden': 'true', focusable: 'false' });
    s.append(...FORMAS[d.forma].svg());
    return el('span', { class: `fig6 fig6--${tam} fig6--${CFG.colores[d.color].id}`, role: 'img', 'aria-label': nombreDibujo(d) }, s);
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
    el('p', { class: 'esc-titulo' }, emblema, el('span', { class: 'esc-titulo__texto' }, el('span', { class: 'esc-lab', text: 'Laboratorio 06 de 09' }), el('span', { class: 'esc-nombre', text: 'Coherencia' }))),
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
      { class: `diapo ${clase}`.trim() },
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
      }, QUIETO ? Math.min(ms, 120) : ms);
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
  // Muestra, uno por clic, textos en el mismo lugar (el anterior se reemplaza): así nada se sale de la pantalla.
  async function relevos(lugar, textos, texto = '→ siguiente') {
    for (const tx of textos) {
      await esperarAvance(texto);
      lugar.replaceChildren(typeof tx === 'string' ? rt(tx, 'p', 'relevo') : tx);
    }
  }

  // ---------- Registro y datos del experimento ----------
  // registro: un ensayo por elección (paso, tipo, estímulo, elección, tiempo en ms).
  // datos: lo que los pasos de resultados necesitan. Cada dato lo produce un paso; al volver a ese paso, se borra.
  const estado = { registro: [], datos: {} };
  const PRODUCE = { cajas: 3, regla: 4, fruta: 5, deriv: 6, incomodidad: 6, puertas: 8, red: 11, ambigua: 12, porQue: 16 };
  // Respuestas "supuestas" cuando se salta hacia adelante sin responder: así los pasos de resultados se ven completos.
  const SUPUESTOS = {
    cajas: [0, 1, 2, 0, 1, 2],
    regla: 'forma',
    fruta: 'yaca',
    deriv: ['si', 'si'],
    incomodidad: 4,
    puertas: ['azul', 'azul', 'naranja'],
    red: ['sentido', 'sentido', 'sentido'],
    ambigua: 1,
    porQue: 'encaja',
  };
  const dato = (campo) => (estado.datos[campo] !== undefined ? estado.datos[campo] : SUPUESTOS[campo]);
  // Listas que se llenan por partes (puertas, estrategias): lo que falte se completa con lo típico.
  const completo = (campo) => SUPUESTOS[campo].map((v, i) => (estado.datos[campo] && estado.datos[campo][i] !== undefined ? estado.datos[campo][i] : v));
  const supuesto = (campo) => estado.datos[campo] === undefined;
  function registrar(paso, tipo, estimulo, eleccion, latencia) {
    estado.registro.push({ paso, tipo, estimulo, eleccion: String(eleccion), latencia: Math.round(latencia || 0) });
  }

  // ---------- Elegir sin retroalimentación ----------
  // Muestra un ensayo y espera la elección. Después solo dice "Registrado", en gris: nunca "correcto".
  // opciones: [{id, texto} | {id, nodo, clase}]. Devuelve { i, id, latencia, botones, caja }.
  function puntos(total, hechos) {
    return el(
      'ol',
      { class: 'puntos', 'aria-label': `Pregunta ${hechos + 1} de ${total}` },
      Array.from({ length: total }, (_, i) => el('li', { class: i < hechos ? 'punto punto--hecho' : i === hechos ? 'punto punto--actual' : 'punto' })),
    );
  }
  function registrado(caja) {
    const f = caja.querySelector('.ensayo-feedback');
    if (f) f.replaceChildren(el('p', { class: 'registrado', text: 'Registrado' }));
  }
  function preguntar({ etiqueta, total, hecho, marco = null, pregunta, opciones, clase = '', claseOpciones = 'opciones--texto', pistaTexto }) {
    return cancelable((listo) => {
      const botones = opciones.map((o, i) => {
        const b = el(
          'button',
          { type: 'button', class: `opcion ${o.nodo ? '' : 'opcion--texto'} ${o.clase || ''}`.trim(), 'aria-keyshortcuts': String(i + 1), 'aria-label': o.aria || null },
          o.nodo || el('span', { text: o.texto }),
          el('span', { class: 'opcion-tecla', text: String(i + 1) }),
        );
        b.addEventListener('click', () => elegir(i));
        return b;
      });
      const caja = el(
        'div',
        { class: `ensayo ${clase}`.trim() },
        el('div', { class: 'ensayo-cabecera' }, etiqueta && el('p', { class: 'diapo-etiqueta', text: etiqueta }), total > 1 ? el('div', { class: 'ensayo-cabecera__fila' }, puntos(total, hecho)) : null),
        marco,
        el('div', { class: 'ensayo-muestra ensayo-muestra--frase' }, pregunta),
        el('div', { class: `opciones ${claseOpciones}` }, botones),
        el('div', { class: 'ensayo-feedback', 'aria-live': 'polite' }),
      );
      mostrar(caja);
      pista.textContent = pistaTexto || t(`La clase elige: ${opciones.map((_, i) => i + 1).join(', ')}`, 'Elige tu respuesta');
      const inicio = performance.now();
      let respondido = false;
      function elegir(i) {
        if (respondido) return;
        respondido = true;
        manejadorTecla = null;
        botones.forEach((b) => (b.disabled = true));
        botones[i].classList.add('opcion--elegida');
        listo({ i, id: opciones[i].id, latencia: performance.now() - inicio, botones, caja });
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

  // ---------- Las tres cajas (parte 1) ----------
  // cajasEstado: para cada caja, la lista de dibujos (índices de DIBUJOS) que la clase puso ahí.
  function cajasVista(asignacion, { tam = 'chico', clase = '' } = {}) {
    const grupos = [[], [], []];
    asignacion.forEach((c, i) => {
      if (c != null) grupos[c].push(i);
    });
    return el(
      'div',
      { class: `cajas6 ${clase}`.trim() },
      CFG.cajas.map((nombre, k) =>
        el(
          'div',
          { class: 'caja6', role: 'group', 'aria-label': `Caja ${nombre}: ${grupos[k].length ? grupos[k].map((i) => nombreDibujo(DIBUJOS[i])).join('; ') : 'vacía'}` },
          el('p', { class: 'caja6__nombre', text: nombre }),
          el('div', { class: 'caja6__fondo' }, grupos[k].map((i) => figura(DIBUJOS[i], tam))),
        ),
      ),
    );
  }

  // Coherencia de las elecciones (criterio de Bordieri et al., 2016): cuántos dibujos siguen la misma caja que los de su
  // misma forma (o su mismo color). Con todo en una caja, las dos reglas "cierran" a la vez y se dice así.
  function consistencia(asig) {
    const porGrupo = (clave) => {
      const grupos = new Map();
      DIBUJOS.forEach((d, i) => {
        const g = clave(d);
        if (!grupos.has(g)) grupos.set(g, []);
        grupos.get(g).push(asig[i]);
      });
      let n = 0;
      for (const lista of grupos.values()) {
        const cuenta = [0, 0, 0];
        lista.forEach((c) => cuenta[c]++);
        n += Math.max(...cuenta);
      }
      return n;
    };
    return { forma: porGrupo((d) => d.forma), color: porGrupo((d) => d.color), unaCaja: new Set(asig).size === 1 };
  }

  // Elegir caja: con las teclas 1 a 3 o con un clic en la caja; el alumno también puede arrastrar el dibujo.
  function elegirCaja({ dibujoIdx, asignacion, hecho }) {
    return cancelable((listo) => {
      const d = DIBUJOS[dibujoIdx];
      const grande = figura(d, 'grande');
      grande.classList.add('fig6--muestra');
      const zona = el('div', { class: 'muestra6' }, grande);
      const vista = cajasVista(asignacion, { clase: 'cajas6--elegir' });
      const cajas = [...vista.querySelectorAll('.caja6')];
      const botones = cajas.map((c, k) => {
        const b = el('button', { type: 'button', class: 'caja6__boton', 'aria-keyshortcuts': String(k + 1), 'aria-label': `Poner el ${nombreDibujo(d)} en la caja ${CFG.cajas[k]}` }, el('span', { class: 'opcion-tecla', text: String(k + 1) }));
        b.addEventListener('click', () => elegir(k));
        c.prepend(b);
        return b;
      });
      const feedback = el('div', { class: 'ensayo-feedback', 'aria-live': 'polite' });
      const caja = el(
        'div',
        { class: 'ensayo ensayo--cajas' },
        el('div', { class: 'ensayo-cabecera' }, el('p', { class: 'diapo-etiqueta', text: t('Seis dibujos, tres cajas', 'Seis dibujos, tres cajas') }), el('div', { class: 'ensayo-cabecera__fila' }, puntos(DIBUJOS.length, hecho))),
        el('p', { class: 'consigna6', text: t('Pongan cada dibujo en una de las tres cajas, agrupándolos como les parezca. No hay respuesta correcta y nadie les dirá nada.', ALUMNO ? 'Pon cada dibujo en una de las tres cajas (tócala o arrastra el dibujo), agrupándolos como te parezca. No hay respuesta correcta y nadie te dirá nada.' : '') }),
        zona,
        vista,
        feedback,
      );
      mostrar(caja);
      pista.textContent = t('La clase elige la caja: 1, 2 o 3', 'Toca una caja o arrastra el dibujo');
      const inicio = performance.now();
      let respondido = false;
      function elegir(k) {
        if (respondido) return;
        respondido = true;
        manejadorTecla = null;
        botones.forEach((b) => (b.disabled = true));
        // El dibujo viaja hasta la caja elegida (o aparece en ella, con movimiento reducido).
        const destino = cajas[k].querySelector('.caja6__fondo');
        const chico = figura(d, 'chico');
        chico.classList.add('fig6--nueva');
        if (!QUIETO) {
          const a = grande.getBoundingClientRect();
          destino.append(chico);
          const b = chico.getBoundingClientRect();
          grande.style.transition = 'transform 0.55s cubic-bezier(.3,.7,.3,1), opacity 0.55s';
          grande.style.transform = `translate(${b.left + b.width / 2 - (a.left + a.width / 2)}px, ${b.top + b.height / 2 - (a.top + a.height / 2)}px) scale(${b.width / a.width})`;
          grande.style.opacity = '0.2';
        } else destino.append(chico);
        cajas[k].classList.add('caja6--recibe');
        feedback.replaceChildren(el('p', { class: 'registrado', text: 'Registrado' }));
        listo({ k, latencia: performance.now() - inicio });
      }
      manejadorTecla = (e) => {
        const k = Number(e.key) - 1;
        if (k >= 0 && k < 3) {
          e.preventDefault();
          elegir(k);
          return true;
        }
        return false;
      };
      // Arrastrar (alumno): el dibujo sigue al dedo o al mouse y se suelta sobre una caja.
      if (ALUMNO) {
        grande.classList.add('fig6--arrastrable');
        grande.addEventListener('pointerdown', (ev) => {
          if (respondido) return;
          ev.preventDefault();
          grande.setPointerCapture(ev.pointerId);
          const x0 = ev.clientX;
          const y0 = ev.clientY;
          grande.classList.add('fig6--arrastrando');
          const bajo = (x, y) => cajas.findIndex((c) => {
            const r = c.getBoundingClientRect();
            return x >= r.left && x <= r.right && y >= r.top && y <= r.bottom;
          });
          const mover = (m) => {
            grande.style.transform = `translate(${m.clientX - x0}px, ${m.clientY - y0}px)`;
            const k = bajo(m.clientX, m.clientY);
            cajas.forEach((c, i) => c.classList.toggle('caja6--encima', i === k));
          };
          const soltar = (m) => {
            grande.removeEventListener('pointermove', mover);
            grande.removeEventListener('pointerup', soltar);
            grande.removeEventListener('pointercancel', soltar);
            grande.classList.remove('fig6--arrastrando');
            cajas.forEach((c) => c.classList.remove('caja6--encima'));
            const k = m.type === 'pointerup' ? bajo(m.clientX, m.clientY) : -1;
            if (k >= 0) {
              grande.style.transform = '';
              elegir(k);
            } else grande.style.transform = '';
          };
          grande.addEventListener('pointermove', mover);
          grande.addEventListener('pointerup', soltar);
          grande.addEventListener('pointercancel', soltar);
        });
      }
    });
  }

  // ---------- Frutas (paso 6) ----------
  const FRUTAS = {
    manzana: { nombre: 'una manzana', d: 'M20 12 Q9 8 7 20 Q6 33 16 34 Q20 33 24 34 Q34 33 33 20 Q31 8 20 12 Z M20 12 Q20 7 23 4 M20 12 Q26 6 30 8' },
    sandia: { nombre: 'una sandía', d: 'M3 16 H37 Q37 35 20 35 Q3 35 3 16 Z M7 16 Q8 30 20 31 Q32 30 33 16 M14 21 h0.01 M20 25 h0.01 M26 21 h0.01' },
    rambutan: { nombre: 'un rambután', d: 'M20 11 a9 9 0 1 0 0.01 0 Z M20 11 V6 M28 14 L31 10 M29 20 H34 M28 27 L31 31 M20 29 V34 M12 27 L9 31 M11 20 H6 M12 14 L9 10' },
    yaca: { nombre: 'una yaca', d: 'M20 3 Q36 4 36 21 Q36 37 20 37 Q4 37 4 21 Q4 4 20 3 Z M20 3 V0.5 M12 12 h0.01 M20 10 h0.01 M28 12 h0.01 M10 20 h0.01 M17 18 h0.01 M24 18 h0.01 M31 20 h0.01 M13 27 h0.01 M20 26 h0.01 M27 27 h0.01 M17 33 h0.01 M24 33 h0.01' },
  };
  function fruta(id, clase) {
    const s = svg('svg', { viewBox: '0 0 40 40', width: '100%', height: '100%', 'aria-hidden': 'true', focusable: 'false' });
    s.append(svg('path', { d: FRUTAS[id].d, class: 'estimulo__trazo' }));
    return el('span', { class: `fruta6 fruta6--${clase} fruta6--${id}`, role: 'img', 'aria-label': `dibujo de ${FRUTAS[id].nombre}` }, s);
  }

  // ---------- Puertas con pago (pasos 9 y 10) ----------
  const PAGOS = [1, 2, 5];
  let puntosTotal = 0;
  function puerta(color, titulo, texto, pago) {
    const s = svg('svg', { viewBox: '0 0 60 80', class: 'puerta6__dibujo', 'aria-hidden': 'true', focusable: 'false' });
    s.append(
      svg('path', { d: 'M8 78 V10 Q8 2 16 2 H44 Q52 2 52 10 V78 Z', class: 'puerta6__marco' }),
      svg('path', { d: 'M14 74 V13 Q14 8 19 8 H41 Q46 8 46 13 V74 Z', class: 'puerta6__hoja' }),
      svg('circle', { cx: 40, cy: 44, r: 2.6, class: 'puerta6__pomo' }),
    );
    return el(
      'span',
      { class: `puerta6 puerta6--${color}` },
      s,
      el('span', { class: 'puerta6__titulo', text: titulo }),
      el('span', { class: 'puerta6__texto', text: texto }),
      el('span', { class: 'puerta6__pago' }, el('strong', { text: String(pago) }), pago === 1 ? ' punto por pregunta' : ' puntos por pregunta'),
    );
  }
  function marcador() {
    return el('p', { class: 'marcador6', 'aria-live': 'polite' }, 'Puntos: ', el('strong', { text: String(puntosTotal) }));
  }
  async function rondaPuertas(ronda) {
    const pago = PAGOS[ronda];
    const r = await preguntar({
      etiqueta: `¿Sentido o puntos? · Ronda ${ronda + 1} de 3`,
      marco: marcador(),
      pregunta: el('p', { class: 'ensayo-texto-pregunta', text: t('¿Qué puerta eligen?', '¿Qué puerta eliges?') }),
      opciones: [
        { id: 'azul', nodo: puerta('azul', 'Puerta azul', `Preguntas sobre ${CA}, ${CB} y ${CC}. Se pueden deducir.`, 1), clase: 'opcion--puerta', aria: `Puerta azul: preguntas sobre ${CA}, ${CB} y ${CC}, se pueden responder. 1 punto por pregunta.` },
        { id: 'naranja', nodo: puerta('naranja', 'Puerta naranja', t('Preguntas sobre palabras que nunca vieron. Solo se puede adivinar.', 'Preguntas sobre palabras que nunca viste. Solo se puede adivinar.'), pago), clase: 'opcion--puerta', aria: `Puerta naranja: preguntas sobre palabras nunca vistas, sin forma de saber la respuesta. ${pago} ${pago === 1 ? 'punto' : 'puntos'} por pregunta.` },
      ],
      claseOpciones: 'opciones--puertas',
      clase: 'ensayo--puertas',
      pistaTexto: t('La clase elige: 1 azul · 2 naranja', 'Elige una puerta'),
    });
    const puertas = (estado.datos.puertas || []).slice(0, ronda);
    puertas[ronda] = r.id;
    estado.datos.puertas = puertas;
    registrar(ronda === 0 ? 9 : 10, 'puerta', `ronda ${ronda + 1}: azul 1 · naranja ${pago}`, r.id, r.latencia);
    const gana = r.id === 'azul' ? 1 : pago;
    puntosTotal += gana;
    const m = r.caja.querySelector('.marcador6');
    m.replaceChildren('Puntos: ', el('strong', { class: 'marcador6__nuevo', text: String(puntosTotal) }), el('span', { class: 'marcador6__suma', text: ` +${gana}` }));
    registrado(r.caja);
    await esperar(900);
  }
  function barrasPuertas() {
    const p = completo('puertas');
    return el(
      'ol',
      { class: 'barras6', 'aria-label': 'Puerta elegida en cada ronda' },
      PAGOS.map((pago, i) =>
        el(
          'li',
          { class: `barras6__fila barras6__fila--${p[i] || 'nada'}` },
          el('span', { class: 'barras6__rotulo' }, el('strong', { text: `Ronda ${i + 1}` }), ` · naranja paga ${pago}`),
          el('span', { class: 'barras6__barra' }, ['azul', 'naranja'].map((c) => el('i', { class: `barras6__seg barras6__seg--${c}${p[i] === c ? ' is-elegida' : ''}` }, el('span', { text: c === 'azul' ? 'Azul · 1' : `Naranja · ${pago}` })))),
        ),
      ),
    );
  }

  // ---------- La red de Ignacio / Renata (pasos 11 a 16) ----------
  // Tres frases que se confirman entre sí, unidas por flechas en las dos direcciones. Las experiencias a las que la
  // persona les cambia el sentido se suman como nodos pequeños en el borde (la red queda igual y ahora las confirma);
  // si deja que cuenten, la frase correspondiente se agrieta, sin borrarse. La red se vuelve a dibujar desde los datos.
  const NODOS = [
    { x: 400, y: 62 },
    { x: 205, y: 280 },
    { x: 595, y: 280 },
  ];
  const BORDE = [
    { x: 118, y: 52, a: 0 },
    { x: 682, y: 52, a: 0 },
    { x: 400, y: 392, a: 1 },
    { x: 112, y: 172, a: 1 },
    { x: 688, y: 172, a: 2 },
  ];
  const anchoPildora = (txt) => Math.max(160, txt.length * 15 + 46);
  function partirTexto(txt, max = 24) {
    const palabras = txt.split(' ');
    const lineas = [''];
    for (const p of palabras) {
      const actualL = lineas[lineas.length - 1];
      if (actualL && (actualL + ' ' + p).length > max) lineas.push(p);
      else lineas[lineas.length - 1] = actualL ? `${actualL} ${p}` : p;
    }
    return lineas.slice(0, 3);
  }
  function redPersona({ estrategias = [], ambigua = null, nuevo = null } = {}) {
    const s = svg('svg', { viewBox: '0 0 800 432', class: 'red6', role: 'img' });
    const defs = svg('defs');
    const mk = svg('marker', { id: 'r6-punta', viewBox: '0 0 10 10', refX: '9', refY: '5', markerWidth: '12', markerHeight: '12', markerUnits: 'userSpaceOnUse', orient: 'auto' });
    mk.append(svg('path', { d: 'M0 0 L10 5 L0 10 z', class: 'red6__punta' }));
    defs.append(mk);
    s.append(defs);
    const capaBorde = svg('g', { class: 'red6__capa-borde' });
    const capaLineas = svg('g');
    const capaNodos = svg('g');
    s.append(capaBorde, capaLineas, capaNodos);
    // Flechas en las dos direcciones entre las tres frases.
    const pares = [
      [0, 1],
      [1, 2],
      [2, 0],
    ];
    pares.forEach(([i, j], k) => {
      for (const [a, b, curva] of [
        [i, j, 18],
        [j, i, 18],
      ]) {
        const A = NODOS[a];
        const B = NODOS[b];
        const dx = B.x - A.x;
        const dy = B.y - A.y;
        const L = Math.hypot(dx, dy);
        const ux = dx / L;
        const uy = dy / L;
        const ra = Math.abs(uy) > 0.5 ? 40 : 104;
        const x1 = A.x + ux * ra;
        const y1 = A.y + uy * ra * 0.8;
        const x2 = B.x - ux * (ra + 6);
        const y2 = B.y - uy * (ra + 6) * 0.8;
        const mx = (x1 + x2) / 2 - uy * curva;
        const my = (y1 + y2) / 2 + ux * curva;
        capaLineas.append(svg('path', { d: `M${x1} ${y1} Q${mx} ${my} ${x2} ${y2}`, class: `red6__flecha red6__flecha--${k}`, 'marker-end': 'url(#r6-punta)' }));
      }
    });
    const grietas = new Set();
    estrategias.forEach((e, i) => {
      if (e === 'cuenta') grietas.add(CFG.experiencias[i].agrieta);
    });
    CFG.red.forEach((txt, i) => {
      const n = NODOS[i];
      const w = anchoPildora(txt);
      const g = svg('g', { class: `red6__nodo${grietas.has(i) ? ' red6__nodo--grieta' : ''}` });
      g.append(svg('rect', { x: n.x - w / 2, y: n.y - 32, width: w, height: 64, rx: 32, class: 'red6__pildora' }));
      g.append(svgTexto({ x: n.x, y: n.y + 8, 'text-anchor': 'middle', class: 'red6__frase' }, txt));
      if (grietas.has(i)) {
        g.append(svg('path', { d: `M${n.x - 18} ${n.y - 30} l10 14 l-8 10 l12 12 l-6 12 l8 12`, class: 'red6__grieta' }));
      }
      capaNodos.append(g);
    });
    // Nodos pequeños en el borde: las experiencias con otro sentido, y la lectura de lo ambiguo.
    const pequeños = [];
    estrategias.forEach((e, i) => {
      if (e === 'sentido') pequeños.push({ texto: CFG.experiencias[i].opciones[0], clave: `e${i}` });
    });
    if (ambigua != null) pequeños.push({ texto: CFG.ambiguaOpciones[ambigua], clave: 'amb', gris: true });
    pequeños.forEach((p, k) => {
      const pos = BORDE[k % BORDE.length];
      const ancla = NODOS[pos.a];
      const lineas = partirTexto(`«${p.texto}»`, 22);
      const w = Math.min(228, Math.max(...lineas.map((l) => l.length)) * 9.2 + 24);
      const h = lineas.length * 21 + 16;
      const g = svg('g', { class: `red6__chico${p.gris ? ' red6__chico--gris' : ''}${p.clave === nuevo ? ' red6__chico--nuevo' : ''}` });
      capaBorde.append(svg('line', { x1: pos.x, y1: pos.y, x2: ancla.x, y2: ancla.y, class: `red6__enlace${p.clave === nuevo ? ' red6__enlace--nuevo' : ''}` }));
      g.append(svg('rect', { x: pos.x - w / 2, y: pos.y - h / 2, width: w, height: h, rx: 12, class: 'red6__chico-caja' }));
      lineas.forEach((l, j) => g.append(svgTexto({ x: pos.x, y: pos.y - h / 2 + 24 + j * 21, 'text-anchor': 'middle', class: 'red6__chico-texto' }, l)));
      capaBorde.append(g);
    });
    const desc = `Red de ${P}: ${CFG.red.join(', ')}; cada frase unida a las otras dos en las dos direcciones.` + (pequeños.length ? ` En el borde: ${pequeños.map((p) => p.texto).join('; ')}.` : '') + (grietas.size ? ` Agrietada: ${[...grietas].map((i) => CFG.red[i]).join(', ')}.` : '');
    s.setAttribute('aria-label', desc);
    return s;
  }
  function ficha(texto, clase = '') {
    return el('div', { class: `ficha6 ${clase}`.trim() }, el('p', { class: 'ficha6__rotulo', text: 'Experiencia nueva' }), el('p', { class: 'ficha6__texto', text: `«${texto}»` }));
  }
  const piensa = () => t(`¿Qué piensa ${P}?`, `¿Qué piensa ${P}?`);

  // Una experiencia llega a la red: ficha que entra, pregunta, voto y efecto en la red.
  async function experiencia({ texto, opciones, idx, etiqueta, gris = false }) {
    const estr = gris ? completo('red') : estado.datos.red || [];
    const red = el('div', { class: 'red6-marco' }, redPersona({ estrategias: estr }));
    const f = ficha(texto, gris ? 'ficha6--gris' : '');
    // Orden: fijo en clase (1 le cambia el sentido · 2 deja que cuente; en la ambigua, el de la especificación),
    // aleatorio para el alumno.
    const base = opciones.map((txt, i) => ({ id: String(i), texto: txt }));
    const orden = ALUMNO ? barajar(base) : base;
    const r = await preguntar({
      etiqueta,
      marco: el('div', { class: 'llegada6' }, red, f),
      pregunta: el('p', { class: 'ensayo-texto-pregunta', text: piensa() }),
      opciones: orden,
      clase: 'ensayo--red',
      claseOpciones: opciones.length === 2 ? 'opciones--frases opciones--dos' : 'opciones--frases',
    });
    const elegida = Number(r.id);
    registrado(r.caja);
    await esperar(500);
    // La ficha entra en la red.
    f.classList.add('ficha6--entra');
    await esperar(650);
    return { elegida, latencia: r.latencia, caja: r.caja, red, ficha: f };
  }

  // ---------- Versión del alumno: guardado, bienvenida, pausa y resumen ----------
  const CLAVE_GUARDADO = 'itaca-lab06-alumno-v2';
  function guardar(paso) {
    if (!ALUMNO) return;
    try {
      localStorage.setItem(CLAVE_GUARDADO, JSON.stringify({ paso, registro: estado.registro, datos: estado.datos, puntos: puntosTotal }));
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
  const esTexto = (v) => typeof v === 'string' && v.length < 200;
  function datosValidos(d) {
    if (!d || typeof d !== 'object') return false;
    const caja = (v) => Number.isInteger(v) && v >= 0 && v < 3;
    if (d.cajas !== undefined && !(Array.isArray(d.cajas) && d.cajas.length === 6 && d.cajas.every(caja))) return false;
    if (d.regla !== undefined && !esTexto(d.regla)) return false;
    if (d.fruta !== undefined && !esTexto(d.fruta)) return false;
    if (d.deriv !== undefined && !(Array.isArray(d.deriv) && d.deriv.length <= 2 && d.deriv.every(esTexto))) return false;
    if (d.incomodidad !== undefined && !(Number.isInteger(d.incomodidad) && d.incomodidad >= 1 && d.incomodidad <= 5)) return false;
    if (d.puertas !== undefined && !(Array.isArray(d.puertas) && d.puertas.length <= 3 && d.puertas.every((p) => p === 'azul' || p === 'naranja'))) return false;
    if (d.red !== undefined && !(Array.isArray(d.red) && d.red.length <= 3 && d.red.every((e) => ESTRATEGIAS.includes(e)))) return false;
    if (d.ambigua !== undefined && !(Number.isInteger(d.ambigua) && d.ambigua >= 0 && d.ambigua < 3)) return false;
    if (d.porQue !== undefined && !esTexto(d.porQue)) return false;
    return Object.keys(d).every((k) => k in PRODUCE);
  }
  function leerGuardado() {
    try {
      const g = JSON.parse(localStorage.getItem(CLAVE_GUARDADO));
      if (!g || !Number.isInteger(g.paso) || g.paso < 1 || g.paso >= PASOS.length || !Array.isArray(g.registro) || !datosValidos(g.datos)) return null;
      const okReg = g.registro.every((r) => r && Number.isInteger(r.paso) && esTexto(r.tipo) && esTexto(r.estimulo) && esTexto(r.eleccion) && Number.isFinite(r.latencia));
      return okReg ? g : null;
    } catch (e) {
      return null;
    }
  }

  async function bienvenida() {
    const guardado = leerGuardado();
    const chipsB = ['Sin ayuda y sin tomar notas', 'Aquí nadie te dirá si acertaste', 'Tus respuestas se guardan solo en tu navegador'].map((txt) => el('span', { class: 'il-chip il-chip--open', text: txt }));
    const pasos = [
      ['Ordenas', 'Pones seis dibujos en tres cajas con nombres sin sentido. Sin regla y sin corrección.'],
      ['Eliges', 'Entre una tarea con sentido y otra al azar que paga más.'],
      ['Predices', `Qué hace ${P} con experiencias que no encajan con lo que cree de sí ${CFG.genero === 'f' ? 'misma' : 'mismo'}.`],
    ].map(([titulo, texto]) => el('li', {}, el('strong', { text: titulo }), texto));
    const acciones = [];
    if (guardado) {
      const seguir = el('button', { type: 'button', class: 'il-btn il-btn--primary' }, `Seguir en el paso ${guardado.paso + 1} de ${PASOS.length}`, ico('arrow'));
      seguir.addEventListener('click', () => {
        estado.registro = guardado.registro.map((r) => ({ ...r }));
        estado.datos = { ...guardado.datos };
        puntosTotal = Number.isInteger(guardado.puntos) ? guardado.puntos : 0;
        irA(guardado.paso, true);
      });
      acciones.push(seguir);
    }
    diapo({
      etiqueta: 'Laboratorio 06 de 09',
      titulo: 'Coherencia',
      cuerpo: ['Ya lo viste en clase. Ahora lo haces tú, a tu ritmo y con **otras palabras, otros dibujos y otra persona**.'],
      extra: el('div', { class: 'bienvenida' }, el('div', { class: 'bienvenida__chips' }, chipsB), el('ol', { class: 'bienvenida__pasos' }, pasos), acciones.length ? el('div', { class: 'bienvenida__acciones' }, acciones) : null),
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
    seguir.addEventListener('click', () => irA(actual, true));
    diapo({
      etiqueta: 'En pausa',
      titulo: 'Tómate un respiro',
      cuerpo: [`Vas en el paso ${actual + 1} de ${PASOS.length}. Al continuar, este paso empieza desde su inicio y se conservan tus respuestas anteriores.`],
      extra: el('div', { class: 'pausa' }, el('span', { class: 'pausa__icono' }, ico('pause')), el('p', {}, seguir)),
    });
    seguir.focus();
  }

  const TEXTO_REGLA = { forma: 'Por forma', color: 'Por color', mezcla: 'Una mezcla', azar: 'Ninguna, elegí al azar' };
  const TEXTO_SN = { si: 'Sí', no: 'No', ns: 'No se puede saber' };
  function resumenAlumno() {
    const c = consistencia(dato('cajas'));
    const fila = (rotulo, valor) => el('li', { class: 'resumen-fila resumen-fila--dos' }, el('span', { text: rotulo }), el('span', { class: 'resumen-fila__resp', text: valor }));
    const otraVez = el('button', { type: 'button', class: 'il-btn il-btn--secondary', text: 'Repetir el experimento' });
    otraVez.addEventListener('click', () => reiniciar());
    const seguir = el('a', { class: 'il-btn il-btn--primary', href: URL_SIGUIENTE }, 'Seguir con el laboratorio', ico('arrow'));
    const estr = completo('red');
    diapo({
      etiqueta: 'Fin',
      titulo: 'Así respondiste',
      extra: [
        el(
          'div',
          { class: 'resumen6' },
          el('div', {}, el('p', { class: 'resumen6__rotulo', text: 'Tus cajas' }), cajasVista(dato('cajas'), { clase: 'cajas6--mini' }), el('p', { class: 'resumen6__dato', text: c.unaCaja ? 'Pusiste todo en la misma caja.' : `Forma: ${c.forma} de 6 · Color: ${c.color} de 6` })),
          el(
            'ul',
            { class: 'resumen-lista' },
            fila('Tu regla', TEXTO_REGLA[dato('regla')] || '—'),
            fila(`¿${CA} más grande que ${CC}?`, TEXTO_SN[dato('deriv')[0]] || '—'),
            fila(`Decir «${CC} es más grande que ${CA}»`, `incomodidad ${dato('incomodidad')} de 5`),
            fila('Puertas', completo('puertas').join(' · ')),
            fila(P, estr.map((e) => NOMBRE_ESTRATEGIA[e]).join(' · ')),
          ),
        ),
        el('p', { class: 'resumen-nota', text: 'Nadie te dijo si acertabas, y aun así respondiste de forma que las cosas encajaran. En la página «Qué acaba de pasar» lo vemos con calma.' }),
        el('p', { class: 'fin-acciones' }, seguir, otraVez),
      ],
      clase: 'diapo--red',
    });
  }

  // ---------- Pantallas que se repiten ----------
  // Recuerdo de los labs 01 y 03: una elección con la marca verde de "correcto", que después se tacha.
  function recuerdoCorrecto() {
    const b = el('span', { class: 'recuerdo6__opcion' }, el('span', { class: 'recuerdo6__marca', 'aria-hidden': 'true' }, ico('check')), el('span', { text: 'Correcto' }));
    return el('div', { class: 'recuerdo6', role: 'img', 'aria-label': 'La marca de «correcto» de los laboratorios 01 y 03, tachada' }, el('p', { class: 'recuerdo6__rotulo', text: 'Labs 01 y 03' }), b, el('span', { class: 'recuerdo6__tacha', 'aria-hidden': 'true' }));
  }
  // Portada: tres nodos unidos por flechas, y un cuarto que llega desde afuera.
  function portadaRed() {
    const s = svg('svg', { viewBox: '0 0 420 220', class: 'portada6', 'aria-hidden': 'true', focusable: 'false' });
    const pts = [
      [150, 50],
      [70, 170],
      [230, 170],
    ];
    for (const [a, b] of [
      [0, 1],
      [1, 2],
      [2, 0],
    ])
      s.append(svg('line', { x1: pts[a][0], y1: pts[a][1], x2: pts[b][0], y2: pts[b][1], class: 'portada6__linea' }));
    pts.forEach(([x, y], i) => s.append(svg('circle', { cx: x, cy: y, r: 22, class: `portada6__nodo portada6__nodo--${i}` })));
    s.append(svg('line', { x1: 380, y1: 110, x2: 254, y2: 158, class: 'portada6__llega' }));
    s.append(svg('circle', { cx: 380, cy: 110, r: 16, class: 'portada6__nuevo' }));
    return s;
  }
  // Ciclo del paso 14: la red guía lo que la persona hace, y lo que hace produce experiencias que encajan.
  function ciclo() {
    const pasos = CFG.ciclo;
    return el(
      'ol',
      { class: 'ciclo6', 'aria-label': `Ciclo: ${pasos.join(', luego ')}, y vuelve a empezar` },
      pasos.map((p, i) => el('li', { class: `ciclo6__paso ciclo6__paso--${i}` }, el('span', { text: p }))),
    );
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
    // ===== Inicio =====
    {
      parte: 'Experimento',
      nombre: 'Portada',
      notas: 'Retoma el cierre del lab 05: "La última vez les pregunté por qué cuesta tanto soltar una frase que no ayuda. Muchos dijeron: porque encaja con todo lo demás. Hoy vemos qué significa \'encajar\', y por qué se siente bien".',
      async ejecutar() {
        if (ALUMNO) return bienvenida();
        diapo({
          etiqueta: 'Laboratorio 06',
          titulo: 'Coherencia',
          cuerpo: ['Hoy vamos a ver qué hacemos cuando algo **no tiene sentido**, y cuando algo **no encaja**.'],
          extra: portadaRed(),
          clase: 'diapo--portada',
        });
        await esperarAvance('→ empezar', 'Empezar');
      },
    },
    {
      parte: 'Experimento',
      nombre: t('Pregunta a la clase: ¿qué significa «ok.»?', 'Piénsalo: ¿qué significa «ok.»?'),
      notas: 'Apertura concreta. Casi nadie elige «no significa nada»: con dos letras y un punto la clase arma una historia que encaje. No expliques todavía: se nombra en los resultados. Si quieres, pide un ejemplo propio de una explicación sobre uno mismo que se sostiene porque encaja.',
      async ejecutar() {
        const OPS = [
          { id: 'enojo', texto: 'Está enojada conmigo' },
          { id: 'ocupada', texto: 'Está ocupada' },
          { id: 'igual', texto: 'Le da igual' },
          { id: 'nada', texto: 'No significa nada' },
        ];
        const marco = el('div', { class: 'ok6' }, el('p', { class: 'ok6__contexto', text: t('Le cuentan a una amiga algo importante. Ella responde:', 'Le cuentas a una amiga algo importante. Ella responde:') }), el('p', { class: 'ok6__globo', text: 'ok.' }));
        const r = await preguntar({ etiqueta: t('Pregunta a la clase', 'Antes de seguir, piénsalo'), marco, pregunta: el('p', { class: 'ensayo-texto-pregunta', text: '¿Qué significa?' }), opciones: OPS });
        await esperarAvance('→ seguir');
        r.caja.querySelector('.ensayo-feedback').replaceChildren(rt(r.id === 'nada'
          ? t('Eligieron «no significa nada». A mucha gente le cuesta: con dos letras y un punto, **arma una historia que encaje**.', 'Elegiste «no significa nada». A mucha gente le cuesta: con dos letras y un punto, **arma una historia que encaje**.')
          : t('Dos letras y un punto, y ya hay **una historia que encaja**. Nadie les dio la respuesta.', 'Dos letras y un punto, y ya tienes **una historia que encaja**. Nadie te dio la respuesta.'), 'p', 'diapo-texto'));
        await esperarAvance();
      },
    },
    {
      parte: 'Experimento',
      nombre: t('Hoy nadie les va a decir si acertaron', 'Hoy nadie te va a decir si acertaste'),
      notas: 'Dilo con calma. Es la condición clave de la parte 1. Después del clic, deja la pregunta en el aire y avanza sin responderla.',
      async ejecutar() {
        const rec = recuerdoCorrecto();
        const d = diapo({
          etiqueta: 'Una regla para hoy',
          titulo: t('Hoy nadie les va a decir si acertaron', 'Hoy nadie te va a decir si acertaste'),
          cuerpo: [t('En los labs 01 y 03, después de cada respuesta aparecía esto.', 'En los labs 01 y 03, después de cada respuesta aparecía esto.')],
          extra: rec,
        });
        await esperarAvance('→ tachar la marca');
        rec.classList.add('recuerdo6--tachado');
        d.append(rt(t('Hoy la pantalla **no les va a decir si acertaron**. Solo va a registrar lo que elijan.', 'Hoy la pantalla **no te va a decir si acertaste**. Solo va a registrar lo que elijas.')));
        await esperarAvance('→ la pregunta');
        diapo({
          etiqueta: t('Pregunta a la clase', 'Antes de seguir, piénsalo'),
          titulo: t('Si nadie te dice si acertaste, ¿por qué elegirías una cosa y no otra?', 'Si nadie te dice si acertaste, ¿por qué elegirías una cosa y no otra?'),
          clase: 'diapo--pregunta',
        });
        await esperarAvance();
      },
    },
    // ===== Parte 1 · Dar sentido sin que nadie corrija =====
    {
      parte: 'Experimento',
      nombre: 'Seis dibujos, tres cajas',
      notas: `La clase dice en voz alta en qué caja va cada dibujo y tú marcas la mayoría con 1, 2 o 3. Si alguien pregunta "¿con qué criterio?", responde: "El que quieras". No des pistas. Con tres cajas y dos colores, la forma es la regla que "cierra" mejor (tres formas, tres cajas), pero hay clases que usan el color y dejan una caja vacía, o inventan una mezcla. Todo sirve.`,
      async ejecutar() {
        const asig = [null, null, null, null, null, null];
        for (let i = 0; i < DIBUJOS.length; i++) {
          const r = await elegirCaja({ dibujoIdx: i, asignacion: asig, hecho: i });
          asig[i] = r.k;
          registrar(4, 'caja', nombreDibujo(DIBUJOS[i]), CFG.cajas[r.k], r.latencia);
          await esperar(850);
        }
        estado.datos.cajas = asig.slice();
        diapo({ etiqueta: 'Seis dibujos, tres cajas', titulo: t('Así quedaron sus cajas', 'Así quedaron tus cajas'), extra: cajasVista(asig, { tam: 'medio', clase: 'cajas6--final' }) });
        await esperarAvance();
      },
    },
    {
      parte: 'Experimento',
      nombre: t('¿Qué regla usaron?', '¿Qué regla usaste?'),
      notas: 'Si alguien eligió al azar, es valioso: pregunta si le costó mantenerlo. Suele decir que sí. La cifra es de Bordieri et al. (2016), con 81 universitarios y una tarea parecida.',
      async ejecutar() {
        const asig = dato('cajas');
        const r = await preguntar({
          etiqueta: t('¿Qué regla usaron?', '¿Qué regla usaste?'),
          marco: cajasVista(asig, { clase: 'cajas6--mini' }),
          pregunta: el('p', { class: 'ensayo-texto-pregunta', text: t('¿Qué regla usaron?', '¿Qué regla usaste?') }),
          opciones: Object.entries(TEXTO_REGLA).map(([id, texto]) => ({ id, texto })),
          claseOpciones: 'opciones--texto opciones--cuatro',
        });
        estado.datos.regla = r.id;
        registrar(5, 'regla', 'regla declarada', r.id, r.latencia);
        registrado(r.caja);
        await esperar(800);
        const lugar = el('div', { class: 'relevo-lugar' });
        const extras = [];
        if (ALUMNO) {
          const c = consistencia(asig);
          const txt = c.unaCaja ? 'Pusiste los seis dibujos en la misma caja: ahí forma y color «cierran» a la vez.' : c.forma >= c.color ? `Tus elecciones siguieron la **forma** en ${c.forma} de 6 (el color, en ${c.color} de 6).` : `Tus elecciones siguieron el **color** en ${c.color} de 6 (la forma, en ${c.forma} de 6).`;
          extras.push(el('div', { class: 'medidor6' }, rt(txt, 'p', 'medidor6__texto')));
        }
        diapo({ etiqueta: t('¿Qué regla usaron?', '¿Qué regla usaste?'), titulo: t(`Dijeron: «${TEXTO_REGLA[r.id]}»`, `Dijiste: «${TEXTO_REGLA[r.id]}»`), extra: [cajasVista(asig, { clase: 'cajas6--mini' }), ...extras, lugar], clase: 'diapo--red' });
        await relevos(lugar, [
          t('Nadie les dio una regla. Nadie les dijo si acertaban.', 'Nadie te dio una regla. Nadie te dijo si acertabas.'),
          t('Y aun así, la mayoría suele usar una y mantenerla.', 'Y aun así, la mayoría usa una y la mantiene.'),
          el('div', { class: 'cifra6' }, el('p', { class: 'cifra6__n' }, el('strong', { text: '80' }), el('span', { text: ' de 81' })), rt('personas **dijeron haber usado alguna regla**, aunque nadie les dio una. Solo **una** dijo haber elegido al azar.', 'p', 'cifra6__texto'), el('p', { class: 'cifra6__fuente', text: 'Bordieri, Kellum, Wilson y Whiteman (2016)' })),
        ]);
        await esperarAvance();
      },
    },
    {
      parte: 'Estación 1 · Damos sentido',
      nombre: 'Creando coherencia: rambután y yaca',
      notas: 'Casi nadie conoce las dos frutas, y aun así la clase responde "la yaca" sin dudar: deriva la relación inversa (A < B, entonces B > A). Al ver los dibujos suele haber un pequeño alivio o un "¡ah!": para la RFT, eso es la coherencia funcionando como reforzador (es una interpretación: aquí no se mide). Si alguien conoce las frutas, mejor: pregunta si se sorprendió de que encajara. Es el puente entre lo no arbitrario (la manzana, que se ve) y lo arbitrario (TAVO, que no se puede ver).',
      async ejecutar() {
        diapo({
          etiqueta: 'Creando coherencia',
          titulo: 'Una manzana es más pequeña que una sandía.',
          extra: [el('div', { class: 'frutas6' }, fruta('manzana', 'chica'), el('span', { class: 'frutas6__menor', text: '<' }), fruta('sandia', 'grande')), rt('Esta frase se puede **comprobar mirando**.')],
        });
        await esperarAvance('→ otra frase');
        const r = await preguntar({
          etiqueta: 'Creando coherencia',
          marco: el('p', { class: 'frase6 frase6--fija', text: 'Un rambután es más pequeño que una yaca.' }),
          pregunta: el('p', { class: 'ensayo-texto-pregunta', text: '¿Cuál de las dos frutas es más grande?' }),
          opciones: [
            { id: 'rambutan', texto: 'El rambután' },
            { id: 'yaca', texto: 'La yaca' },
            { id: 'ns', texto: 'No se puede saber' },
          ],
        });
        estado.datos.fruta = r.id;
        registrar(6, 'fruta', 'rambután < yaca: ¿cuál es más grande?', r.id, r.latencia);
        registrado(r.caja);
        await esperarAvance('→ ver las frutas');
        diapo({
          etiqueta: 'Creando coherencia',
          titulo: 'Un rambután es más pequeño que una yaca.',
          extra: [el('div', { class: 'frutas6 frutas6--revela' }, fruta('rambutan', 'chica'), el('span', { class: 'frutas6__menor', text: '<' }), fruta('yaca', 'enorme')), el('p', { class: 'encaja6__sello', text: 'Encaja' }), rt(t('Casi nadie conoce estas frutas, y aun así supieron cuál era más grande: **lo sacaron de la frase**, no de mirarlas. Y cuando por fin las vieron, encajaba. Esa sensación de «tiene sentido» es lo que este lab estudia.', 'Quizá nunca viste estas frutas, y aun así pudiste saber cuál era más grande: **lo sacaste de la frase**, no de mirarlas. Y cuando por fin las viste, encajaba. Esa sensación de «tiene sentido» es lo que este lab estudia.'), 'p', 'diapo-texto')],
        });
        await esperarAvance();
      },
    },
    {
      parte: 'Estación 1 · Damos sentido',
      nombre: `${CA}, ${CB} y ${CC}: derivar sin corrección y decir lo que no encaja`,
      notas: 'Suele haber risas o voces que bajan. Pregunta: "Es una frase sobre palabras inventadas, y nadie pierde nada por decirla. ¿Por qué cuesta?". Marca la incomodidad que dice la mayoría con las teclas 1 a 5.',
      async ejecutar() {
        const fijas = () => el('div', { class: 'frases6' }, rt(`**${CA}** es más grande que **${CB}**.`, 'p', 'frase6 frase6--fija'), rt(`**${CB}** es más grande que **${CC}**.`, 'p', 'frase6 frase6--fija'));
        const preguntas = [`¿${CA} es más grande que ${CC}?`, `¿${CC} es más pequeño que ${CB}?`];
        const deriv = [];
        diapo({
          etiqueta: 'Sin corrección',
          titulo: 'Dos frases sobre palabras inventadas',
          extra: [fijas(), rt(t('Con solo estas dos frases, respondan dos preguntas. Algunas cosas no están dichas: piensen si se pueden **deducir**. Nadie les dirá si acertaron.', 'Con solo estas dos frases, responde dos preguntas. Algunas cosas no están dichas: piensa si se pueden **deducir**. Nadie te dirá si acertaste.'))],
        });
        await esperarAvance('→ las preguntas');
        for (let i = 0; i < preguntas.length; i++) {
          const r = await preguntar({
            etiqueta: 'Sin corrección',
            total: 2,
            hecho: i,
            marco: fijas(),
            pregunta: el('p', { class: 'ensayo-texto-pregunta', text: preguntas[i] }),
            opciones: [
              { id: 'si', texto: 'Sí' },
              { id: 'no', texto: 'No' },
              { id: 'ns', texto: 'No se puede saber' },
            ],
          });
          deriv.push(r.id);
          registrar(7, 'derivar', preguntas[i], r.id, r.latencia);
          registrado(r.caja);
          await esperar(900);
        }
        estado.datos.deriv = deriv;
        const grande = el('p', { class: 'frase6 frase6--enorme' }, el('strong', { text: CC }), ' es más grande que ', el('strong', { text: CA }));
        diapo({
          etiqueta: t('Todos juntos, en voz alta', 'En voz alta, aunque estés solo'),
          titulo: null,
          extra: [fijas(), rt(t('Esta frase **contradice** lo que acaban de aprender. Díganla igual, todos juntos y en voz alta, y fíjense en cómo se siente:', 'Esta frase **contradice** lo que acabas de aprender. Dila igual, en voz alta, y fíjate en cómo se siente:')), grande],
          clase: 'diapo--decir',
        });
        await esperarAvance('→ ¿cuánto incomodó?');
        const escala = ['Nada', 'Poco', 'Algo', 'Bastante', 'Mucho'];
        const r = await preguntar({
          etiqueta: t('Todos juntos, en voz alta', 'En voz alta'),
          marco: el('p', { class: 'frase6 frase6--fija' }, el('strong', { text: CC }), ' es más grande que ', el('strong', { text: CA })),
          pregunta: el('p', { class: 'ensayo-texto-pregunta', text: t('¿Cuánto les incomodó decirlo?', '¿Cuánto te incomodó decirlo?') }),
          opciones: escala.map((txt, i) => ({ id: String(i + 1), nodo: el('span', { class: 'escala6__op' }, el('strong', { text: String(i + 1) }), el('span', { text: txt })), clase: 'opcion--escala' })),
          claseOpciones: 'opciones--escala',
          pistaTexto: t('La clase elige: 1 a 5', 'Elige de 1 a 5'),
        });
        estado.datos.incomodidad = Number(r.id);
        registrar(7, 'incomodidad', `${CC} es más grande que ${CA}`, r.id, r.latencia);
        registrado(r.caja);
        await esperarAvance();
      },
    },
    {
      parte: 'Estación 1 · Damos sentido',
      nombre: 'Resultados: nadie dijo "correcto"',
      notas: 'De dónde viene: "De chicos, la comunidad reforzó durante años que lo que decíamos tuviera sentido: \'eso no tiene sentido\' era una corrección; \'claro, tiene sentido\', una aprobación. Hoy ya no hace falta que alguien lo diga". Aclara el matiz: lo que vimos muestra que la clase da sentido sin corrección; que eso refuerce se estudia mejor con la elección de la parte 2.',
      async ejecutar() {
        const deriv = dato('deriv');
        const inc = dato('incomodidad');
        const barraInc = el('div', { class: 'incomodidad6', role: 'img', 'aria-label': `Incomodidad: ${inc} de 5` }, Array.from({ length: 5 }, (_, i) => el('i', { class: i < inc ? 'is-lleno' : '' })), el('span', { text: `${inc} de 5` }));
        const tablero = el(
          'div',
          { class: 'tablero6' },
          el('div', { class: 'tablero6__item' }, el('p', { class: 'tablero6__rotulo', text: 'Los dibujos' }), cajasVista(dato('cajas'), { clase: 'cajas6--mini' })),
          el(
            'div',
            { class: 'tablero6__item' },
            el('p', { class: 'tablero6__rotulo', text: `${CA}, ${CB} y ${CC}` }),
            el('ul', { class: 'tablero6__lista' }, el('li', {}, `¿${CA} > ${CC}? `, el('strong', { text: TEXTO_SN[deriv[0]] || '—' })), el('li', {}, `¿${CC} < ${CB}? `, el('strong', { text: TEXTO_SN[deriv[1]] || '—' }))),
          ),
          el('div', { class: 'tablero6__item' }, el('p', { class: 'tablero6__rotulo', text: `«${CC} > ${CA}»` }), barraInc),
        );
        const lugar = el('div', { class: 'relevo-lugar' });
        diapo({ etiqueta: 'Resultados', titulo: 'Nadie dijo «correcto»', extra: [tablero, lugar], clase: 'diapo--red' });
        await relevos(lugar, [
          t('Con los dibujos, **dieron sentido** a algo que no lo tenía.', 'Con los dibujos, **diste sentido** a algo que no lo tenía.'),
          deriv[0] === 'si' && deriv[1] === 'si'
            ? t(`Con ${CA}, ${CB} y ${CC}, respondieron lo que nadie les dijo, **sin dudar**.`, `Con ${CA}, ${CB} y ${CC}, respondiste lo que nadie te dijo, **sin dudar**.`)
            : t(`Con ${CA}, ${CB} y ${CC}, la clase no respondió «sí» a las dos. La mayoría de la gente sí lo hace: deriva lo que nadie le dijo.`, `Con ${CA}, ${CB} y ${CC}, no respondiste «sí» a las dos. La mayoría de la gente sí lo hace: deriva lo que nadie le dijo.`),
          'Y decir lo que no encaja suele **incomodar**.',
          el('div', { class: 'cierre-concepto' }, el('p', { class: 'cierre-concepto__rotulo', text: 'Esto tiene nombre' }), el('p', { class: 'cierre-concepto__nombre', text: 'Coherencia' }), el('p', { class: 'cierre-frase', text: 'Responder de forma que encaje con lo que ya aprendimos. Para la RFT, en los hablantes adultos, que algo tenga sentido funciona como reforzador por sí mismo; que no lo tenga, como algo aversivo.' })),
        ]);
        await esperarAvance('→ en resumen');
        await cierreTres({
          titulo: 'Lo que acaba de pasar',
          hiciste: t(`Ordenaron dibujos sin regla y sin que nadie dijera si estaba bien. Con ${CA}, ${CB} y ${CC}, respondieron preguntas que nadie les enseñó y dijeron en voz alta una frase que no encajaba.`, `Ordenaste dibujos sin regla y sin que nadie dijera si estaba bien. Con ${CA}, ${CB} y ${CC}, respondiste preguntas que nadie te enseñó y dijiste en voz alta una frase que no encajaba.`),
          significa: 'Dar sentido no necesitó que nadie corrigiera, y lo que no encaja suele incomodar. Para la RFT eso es **coherencia**: en los adultos, que algo encaje con lo que ya sabemos funciona como reforzador por sí mismo, y que no encaje, como algo aversivo.',
          responde: '¿Por qué buscamos que las cosas tengan sentido aunque nadie nos premie? Porque una larga historia de aprendizaje hizo que el sentido mismo nos refuerce. La estación 2 lo pone a prueba: ¿elegimos lo que tiene sentido aunque no pague más?',
        });
        await esperarAvance();
      },
    },
    // ===== Parte 2 · ¿Sentido o puntos? =====
    {
      parte: 'Estación 2 · Sentido o puntos',
      nombre: 'Dos puertas, el mismo pago',
      notas: 'Los puntos no valen nada fuera de la clase, y eso está bien: lo que interesa es hacia dónde va la elección cuando lo único que cambia es si se puede dar sentido. Patrón esperado: muchos eligen la puerta azul, pero no todos (en Bordieri et al., 2016, menos de la mitad mostró una preferencia clara). Marca 1 (azul) o 2 (naranja).',
      async ejecutar() {
        puntosTotal = 0;
        const ejemplo = (color, titulo, pregunta, nota) => el('div', { class: `ejemplo6 ejemplo6--${color}` }, el('p', { class: 'ejemplo6__titulo', text: titulo }), el('p', { class: 'ejemplo6__pregunta', text: pregunta }), rt(nota, 'p', 'ejemplo6__nota'));
        const pasos = [
          rt(t('Van a elegir **una de dos puertas**. Detrás de cada una hay una tarea con preguntas de sí o no.', 'Vas a elegir **una de dos puertas**. Detrás de cada una hay una tarea con preguntas de sí o no.'), 'p', 'diapo-texto oculto'),
          el('div', { class: 'ejemplos6 oculto' },
            ejemplo('azul', 'Puerta azul · por ejemplo', `«¿${CA} es más grande que ${CC}?»`, t('Se puede **deducir** con lo que ya saben.', 'Se puede **deducir** con lo que ya sabes.')),
            ejemplo('naranja', 'Puerta naranja · por ejemplo', '«¿PRAMO es más grande que TELU?»', t('Nunca vieron esas palabras: solo se puede **adivinar**.', 'Nunca viste esas palabras: solo se puede **adivinar**.')),
          ),
          rt(t('Por ahora las dos pagan lo mismo: **1 punto por pregunta**, acierten o no. No hace falta responderlas: lo que se registra es **qué puerta eligen**.', 'Por ahora las dos pagan lo mismo: **1 punto por pregunta**, aciertes o no. No hace falta responderlas: lo que se registra es **qué puerta eliges**.'), 'p', 'diapo-texto oculto'),
          rt(t('La pregunta del experimento: si ganan lo mismo, **¿qué tarea prefieren, la que tiene sentido o la de adivinar?** Y si la de adivinar paga más, ¿cambian?', 'La pregunta del experimento: si ganas lo mismo, **¿qué tarea prefieres, la que tiene sentido o la de adivinar?** Y si la de adivinar paga más, ¿cambias?'), 'p', 'diapo-texto ejemplos6__pregunta oculto'),
        ];
        diapo({ etiqueta: '¿Sentido o puntos?', titulo: 'Dos puertas, el mismo pago', extra: pasos });
        for (const n of pasos) {
          await esperarAvance('→ siguiente');
          n.classList.remove('oculto');
        }
        await esperarAvance('→ las puertas');
        await rondaPuertas(0);
        await esperarAvance();
      },
    },
    {
      parte: 'Estación 2 · Sentido o puntos',
      nombre: 'La tarea al azar paga más',
      notas: 'La misma elección dos veces más, con otro pago para la puerta naranja. Patrón esperado: azul con pago igual; menos azul a medida que sube el pago de la naranja. Buena noticia para la clínica: si la coherencia es una consecuencia más, otras consecuencias (lo que a la persona le importa) pueden pesar más. Se retoma en el paso 16.',
      async ejecutar() {
        if (!estado.datos.puertas) estado.datos.puertas = [SUPUESTOS.puertas[0]];
        diapo({ etiqueta: '¿Sentido o puntos?', titulo: 'Ahora la puerta naranja paga más', cuerpo: ['Las mismas dos puertas. La azul sigue pagando **1 punto**; la naranja paga primero **2 puntos** por pregunta y después **5**.', t('¿Siguen con la tarea que tiene sentido, o van por los puntos?', '¿Sigues con la tarea que tiene sentido, o vas por los puntos?')] });
        await esperarAvance('→ ronda 2');
        await rondaPuertas(1);
        await rondaPuertas(2);
        const lugar = el('div', { class: 'relevo-lugar' });
        diapo({ etiqueta: '¿Sentido o puntos?', titulo: t('Lo que eligieron', 'Lo que elegiste'), extra: [barrasPuertas(), lugar], clase: 'diapo--red' });
        await relevos(lugar, [
          'Con el mismo pago, muchas personas eligen la tarea **con sentido**, aunque no todas.',
          t('Cuando la otra pagaba más, algunos **cambiaron**.', 'Cuando la otra paga más, algunos **cambian**.'),
          'La coherencia **pesa**, pero no es lo único que pesa: compite con otras consecuencias.',
          'Algo parecido estudiaron Wray et al. (2012), donde 11 de 17 personas eligieron la tarea con sentido, y Bordieri et al. (2016), donde menos de la mitad mostró una preferencia clara y, cuando llegar a esa tarea costaba más espera, hubo una tendencia a cambiar.',
        ]);
        await esperarAvance('→ en una frase');
        diapo({ etiqueta: '¿Sentido o puntos?', titulo: 'Solemos preferir lo que tiene sentido.', cuerpo: ['Pero cuando otra cosa **importa más**, podemos elegir distinto.'], clase: 'diapo--consigna' });
        await esperarAvance('→ en resumen');
        const pu = completo('puertas');
        const primeraAzul = pu[0] === 'azul';
        const seFueANaranja = pu[1] === 'naranja' || pu[2] === 'naranja';
        await cierreTres({
          titulo: 'Lo que acaba de pasar',
          hiciste: t(`Eligieron tres veces entre dos puertas: ${pu.join(', ')}. En la primera ronda las dos pagaban lo mismo; después la naranja pagó 2 y luego 5 puntos. Los puntos no valen nada fuera de la clase: servían para ver **hacia dónde va la elección**.`, `Elegiste tres veces entre dos puertas: ${pu.join(', ')}. En la primera ronda las dos pagaban lo mismo; después la naranja pagó 2 y luego 5 puntos. Los puntos no valen nada fuera del ejercicio: servían para ver **hacia dónde va tu elección**.`),
          significa: [primeraAzul ? t('Con el mismo pago, lo único distinto era si la tarea tenía sentido, y eligieron la azul: el sentido **atrajo por sí mismo**, sin puntos de más.', 'Con el mismo pago, lo único distinto era si la tarea tenía sentido, y elegiste la azul: el sentido **atrajo por sí mismo**, sin puntos de más.') : t('Con el mismo pago, lo único distinto era si la tarea tenía sentido, y eligieron la naranja: esta vez el sentido no inclinó la balanza. Es frecuente: en Bordieri et al. (2016), menos de la mitad mostró una preferencia clara.', 'Con el mismo pago, lo único distinto era si la tarea tenía sentido, y elegiste la naranja: esta vez el sentido no inclinó la balanza. Es frecuente: en Bordieri et al. (2016), menos de la mitad mostró una preferencia clara.'), seFueANaranja ? 'Cuando la naranja pagó más, los puntos pesaron más que el sentido.' : 'Aunque la naranja pagó más, el sentido pesó más que los puntos.'].join(' '),
          responde: 'Dos preguntas. ¿La coherencia atrae aunque no pague más? A muchas personas sí, no a todas. ¿Y si otra cosa paga más? **Compite**: a veces gana y a veces pierde. Para la clínica es una buena noticia: lo que a una persona le importa puede pesar más que mantener su historia de siempre.',
        });
        await esperarAvance();
      },
    },
    // ===== Parte 3 · La red de Ignacio / Renata =====
    {
      parte: 'Estación 3 · Cuando la historia es sobre mí',
      nombre: CFG.red.map((x) => x.charAt(0) + x.slice(1).toLowerCase()).join(' · '),
      notas: `Remarca que no se analiza si la red es verdadera, sino cómo se mantiene. Es la misma estructura que ${CA}, ${CB} y ${CC}, con otro contenido. Enlaza con las diapositivas "Yo = inútil" (págs. 194 y 195): "yo" en coordinación con "inútil", y por jerarquía todo lo que entra en esa clase ("no habla mucho", "falla en todo", "no hace bien las cosas").`,
      async ejecutar() {
        diapo({
          etiqueta: `La red de ${P}`,
          titulo: `${P}, ${CFG.edad} años`,
          extra: [el('div', { class: 'red6-marco red6-marco--entra' }, redPersona()), rt('Cada frase **confirma** a las otras dos.')],
          clase: 'diapo--red',
        });
        await esperarAvance();
      },
    },
    {
      parte: 'Estación 3 · Cuando la historia es sobre mí',
      nombre: 'Tres experiencias que no encajan',
      notas: t(
        'Ahora la clase predice qué pensaría Ignacio. No hay datos de cuál de las dos opciones elige más la gente: lo que importa es qué le pasa a la red en cada caso. Orden fijo: 1 le cambia el sentido · 2 deja que cuente.',
        'Orden aleatorio para el alumno.',
      ),
      async ejecutar() {
        diapo({
          etiqueta: `La red de ${P}`,
          titulo: `Tres cosas que le pasan a ${P}`,
          cuerpo: [
            `Ahora le pasan tres cosas que **no encajan** con lo que ${P} cree de sí.`,
            t(`En cada una, elijan qué pensaría ${P}. Una opción le **cambia el sentido** a lo que pasó para que encaje; la otra **deja que cuente**.`, `En cada una, elige qué pensaría ${P}. Una opción le **cambia el sentido** a lo que pasó para que encaje; la otra **deja que cuente**.`),
            t('Después van a ver qué le pasa a su red con cada respuesta.', 'Después vas a ver qué le pasa a su red con cada respuesta.'),
          ],
          clase: 'diapo--pregunta',
        });
        await esperarAvance('→ la primera');
        const estr = [];
        estado.datos.red = estr;
        for (let i = 0; i < CFG.experiencias.length; i++) {
          const e = CFG.experiencias[i];
          const r = await experiencia({ texto: e.texto, opciones: e.opciones, idx: i, etiqueta: `Experiencia ${i + 1} de 3` });
          const s = ESTRATEGIAS[r.elegida];
          estr.push(s);
          registrar(12, 'estrategia', e.texto, s, r.latencia);
          // Efecto en la red: crece por el borde (le cambia el sentido) o una frase se agrieta (deja que cuente).
          const nueva = redPersona({ estrategias: estr, nuevo: `e${i}` });
          r.red.replaceChildren(nueva);
          const pie = el('p', { class: 'red6-pie', text: s === 'cuenta' ? 'Una frase se agrieta: no se borra, pero ya no encaja del todo con lo que vivió.' : 'La red quedó igual, y ahora esta experiencia también la confirma.' });
          r.caja.querySelector('.ensayo-feedback').replaceChildren(pie);
          await esperarAvance(i < 2 ? '→ siguiente experiencia' : '→ seguir');
        }
      },
    },
    {
      parte: 'Estación 3 · Cuando la historia es sobre mí',
      nombre: 'Una experiencia ambigua',
      notas: 'Es el mismo fenómeno que los dibujos del paso 4: ante algo que no tiene un sentido claro, damos uno, y el que damos depende de la historia. En Bordieri et al. (2016), las personas ordenaron estímulos ambiguos de forma "congruente con su historia de aprendizaje previa". La regla queda en pantalla para el paso 17.',
      async ejecutar() {
        const r = await experiencia({ texto: CFG.ambigua, opciones: CFG.ambiguaOpciones, etiqueta: 'Una experiencia ambigua', gris: true });
        estado.datos.ambigua = r.elegida;
        registrar(13, 'ambigua', CFG.ambigua, String(r.elegida + 1), r.latencia);
        r.red.replaceChildren(redPersona({ estrategias: completo('red'), ambigua: r.elegida, nuevo: 'amb' }));
        const pie = r.caja.querySelector('.ensayo-feedback');
        await esperarAvance('→ qué pasó');
        pie.replaceChildren(rt('Lo ambiguo también se ordena. Y se ordena **hacia lo que ya había**.', 'p', 'red6-pie'));
        if (r.elegida === 1) {
          await esperarAvance('→ una regla');
          pie.append(el('div', { class: 'regla6' }, el('span', { class: 'regla6__rotulo', text: 'Regla' }), el('span', { text: CFG.regla })));
        }
        await esperarAvance();
      },
    },
    {
      parte: 'Estación 3 · Cuando la historia es sobre mí',
      nombre: 'Resultados: lo mismo que hicieron con los dibujos',
      notas: `Es la idea central. Una precisión de lenguaje: "la red se defiende" es una forma de hablar. La red no hace nada: es ${P} quien le cambia el sentido a lo que no encaja, porque, para la RFT, que encaje lo refuerza. Que a lo que no encaja se le cambie el sentido está en Villatte et al. (2016) y en la diapositiva de la pág. 197; que lo nuevo se sume sin borrar lo anterior, en Hayes, Strosahl y Wilson (2014). El ciclo sigue la diapositiva de la pág. 183.`,
      async ejecutar() {
        const lugar = el('div', { class: 'relevo-lugar' });
        const red = redPersona({ estrategias: completo('red'), ambigua: dato('ambigua') });
        diapo({
          etiqueta: 'Resultados',
          titulo: t('Lo mismo que hicieron con los dibujos', 'Lo mismo que hiciste con los dibujos'),
          extra: [el('div', { class: 'lado6' }, el('div', { class: 'red6-marco red6-marco--chico' }, red), cajasVista(dato('cajas'), { clase: 'cajas6--mini cajas6--columna' })), lugar],
          clase: 'diapo--red',
        });
        await relevos(lugar, [
          el('ul', { class: 'estrategias6' }, ESTRATEGIAS.map((e, i) => el('li', { class: `estrategias6__${e}` }, el('strong', { text: NOMBRE_ESTRATEGIA[e] }), ['la experiencia entra, pero confirma lo que ya creía', 'se suma algo distinto; lo anterior no se borra'][i]))),
          'Cambiarle el sentido mantiene la red. Y la hace **más grande**: cada experiencia con otro sentido es una confirmación más.',
          t(`Con lo ambiguo, ustedes y ${P} hicieron lo mismo: le dieron un sentido que **encaja** con lo que ya había.`, `Con lo ambiguo, tú y ${P} hicieron lo mismo: le dieron un sentido que **encaja** con lo que ya había.`),
          t('**Lo que les permitió dar sentido sin que nadie corrigiera es lo mismo que mantiene la red que le hace daño.**', '**Lo que te permitió dar sentido sin que nadie corrigiera es lo mismo que mantiene la red que le hace daño.**'),
        ]);
        await esperarAvance('→ y además');
        diapo({
          etiqueta: 'Resultados',
          titulo: `La red también guía lo que ${P} hace`,
          extra: [ciclo(), rt(`Y lo que hace produce nuevas experiencias que **encajan**.`)],
          clase: 'diapo--red',
        });
        await esperarAvance('→ en una frase');
        diapo({ etiqueta: 'Lo que encaja', titulo: t(`${P} hizo con sus experiencias lo mismo que ustedes con los dibujos`, `${P} hizo con sus experiencias lo mismo que tú con los dibujos`), cuerpo: ['Darles un sentido que **encaje**.'], clase: 'diapo--consigna' });
        await esperarAvance('→ en resumen');
        await cierreTres({
          titulo: 'Lo que acaba de pasar',
          hiciste: t(`Pensaron qué haría ${P} ante tres experiencias que no encajaban con lo que cree de sí y ante una experiencia ambigua.`, `Elegiste qué pensaría ${P} ante tres experiencias que no encajaban con lo que cree de sí y ante una experiencia ambigua.`),
          significa: 'Si a lo que no encaja se le **cambia el sentido**, la red queda igual y además crece. Si se **deja que cuente**, lo anterior no se borra, pero se suma algo distinto. Y lo ambiguo se ordenó hacia lo que ya había: es la misma coherencia que ordenó los dibujos.',
          responde: '¿Por qué una historia dolorosa sobre uno mismo se mantiene aunque pasen cosas que la contradicen? Porque la coherencia que nos ayuda a dar sentido también la sostiene. Por eso, en consulta, discutir si es verdad suele servir poco; ayuda más preguntar si sirve.',
        });
        await esperarAvance();
      },
    },
    // ===== Cierre =====
    {
      parte: 'Estación 3 · Cuando la historia es sobre mí',
      nombre: 'Los dos lados de la coherencia',
      notas: 'Sin coherencia no habría lenguaje. El problema no es la coherencia: es cuando es lo único que pesa.',
      async ejecutar() {
        const ayuda = [
          `Aprender y responder sin que nadie nos corrija (los dibujos, ${CA})`,
          'Entendernos con otros: si hablamos con sentido, nos entienden',
          'Notar errores: lo que no encaja llama la atención',
        ];
        const atrapa = [
          `Le cambiamos el sentido a lo bueno para que encaje (${CFG.experiencias[0].texto.replace(/\.$/, '').toLowerCase()})`,
          `Solemos resolver lo ambiguo hacia la misma historia («${CFG.ambiguaOpciones[1].replace(/^Esto (es |pasa )?/, '').replace(/\.$/, '')}»)`,
          'A veces preferimos tener razón a que la vida funcione',
        ];
        const li = (txt) => el('li', { class: 'oculto', text: txt });
        const colA = ayuda.map(li);
        const colB = atrapa.map(li);
        const final = rt('**Coherente** no es lo mismo que **verdadero**, ni lo mismo que **útil**.', 'p', 'lados6__final oculto');
        diapo({
          etiqueta: 'Cierre',
          titulo: 'Los dos lados de la coherencia',
          extra: [el('div', { class: 'lados6' }, el('div', { class: 'lados6__col lados6__col--ayuda' }, el('p', { class: 'lados6__titulo', text: 'Nos ayuda a…' }), el('ul', {}, colA)), el('div', { class: 'lados6__col lados6__col--atrapa' }, el('p', { class: 'lados6__titulo', text: 'Nos atrapa cuando…' }), el('ul', {}, colB))), final],
          clase: 'diapo--red',
        });
        await revelar(colA, '→ nos ayuda a…');
        await revelar(colB, '→ nos atrapa cuando…');
        await revelar([final], '→ en una frase');
        await esperarAvance();
      },
    },
    {
      parte: 'Estación 3 · Cuando la historia es sobre mí',
      nombre: 'En consulta: de "¿es verdad?" a "¿te sirve?"',
      notas: 'Conecta con el lab 05: discutir el contenido suele agregar relaciones a la red sin quitar la original. Ahora sabemos además que la persona suele cambiarle el sentido a lo que no encaja (Villatte et al., 2016). Cambiar el criterio de "verdad" a "funcionalidad" es lo que ACT llama workability. Y la parte 2 da una pista: si algo importa más que tener razón, la elección puede cambiar. Eso es el lab 08 (valores).',
      async ejecutar() {
        const f = ficha(CFG.rebote);
        const red = el('div', { class: 'red6-marco red6-marco--chico' }, redPersona({ estrategias: completo('red'), ambigua: dato('ambigua') }));
        const bocadillo = (txt) => el('p', { class: 'bocadillo6' }, el('span', { class: 'bocadillo6__quien', text: 'Terapeuta' }), el('span', { text: `«${txt}»` }));
        const lugar = el('div', { class: 'relevo-lugar' });
        diapo({ etiqueta: 'En consulta', titulo: 'Primera respuesta posible', extra: [bocadillo(CFG.terapeuta1), el('div', { class: 'llegada6 llegada6--rebote' }, red, f), lugar], clase: 'diapo--red' });
        await esperarAvance('→ la ficha llega a la red');
        f.classList.add('ficha6--rebota');
        await esperar(900);
        lugar.replaceChildren(rt(`Es otro dato. **${P} ya sabe qué hacer con los datos.**`, 'p', 'relevo'));
        await esperarAvance('→ otra respuesta posible');
        const dos = el('div', { class: 'relevo-lugar' });
        diapo({ etiqueta: 'En consulta', titulo: 'Otra respuesta posible', extra: [bocadillo(CFG.terapeuta2), dos], clase: 'diapo--red' });
        await relevos(dos, [
          'No discute si encaja. Cambia la pregunta: de si es **verdad** a si **sirve**.',
          el('div', { class: 'recuerda6' }, el('p', { class: 'tablero6__rotulo', text: 'Lo que vimos en la parte 2' }), barrasPuertas(), rt('Cuando otra consecuencia **pesa más**, la elección cambia.')),
        ]);
        await esperarAvance('→ en una frase');
        diapo({
          etiqueta: '¿Es verdad o te sirve?',
          titulo: `Discutir si «${CFG.corta}» es verdad le da a ${P} otro dato que acomodar.`,
          cuerpo: ['Preguntar si le **sirve** cambia el juego.'],
          clase: 'diapo--consigna',
        });
        await esperarAvance();
      },
    },
    {
      parte: 'Cierre',
      nombre: 'Adelanto: una regla que nace de la red',
      notas: 'Un gancho hacia el laboratorio 07 (reglas). La clase responde y marcas la opción que diga la mayoría. No comentes el resultado. En el original, esta regla era el "Nivel 2"; aquí queda como puente.',
      async ejecutar() {
        const r = await preguntar({
          etiqueta: 'Adelanto · Laboratorio 07',
          marco: el('div', { class: 'regla6 regla6--grande' }, el('span', { class: 'regla6__rotulo', text: 'Regla' }), el('span', { text: CFG.regla })),
          pregunta: el('p', { class: 'ensayo-texto-pregunta ensayo-texto-pregunta--larga', text: `${P} sigue esta regla: ${CFG.reglaConducta}. ¿Por qué la sigue?` }),
          opciones: [
            { id: 'funciona', texto: 'Porque le funciona' },
            { id: 'encaja', texto: `Porque encaja con lo que cree de sí ${CFG.genero === 'f' ? 'misma' : 'mismo'}` },
            { id: 'ns', texto: 'No se puede saber' },
          ],
        });
        estado.datos.porQue = r.id;
        registrar(17, 'adelanto', CFG.regla, r.id, r.latencia);
        registrado(r.caja);
        await esperarAvance('→ terminar');
        diapo({ etiqueta: 'Adelanto · Laboratorio 07', titulo: 'Una regla que nace de la red', cuerpo: ['¿Por qué seguimos reglas que **no nos sirven**? Lo veremos en el laboratorio 07.'], clase: 'diapo--consigna' });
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
      el('p', { class: 'esc-indice__ayuda', text: 'Teclas: → avanzar · ← paso anterior · 1 a 5 elegir · F pantalla completa · N notas · R reiniciar · Esc cerrar' }),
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
        const supuestos = Object.entries(PRODUCE).filter(([c, paso]) => paso < i && supuesto(c));
        notas.replaceChildren(...[
          el('p', { class: 'esc-notas__rotulo', text: `Notas para ti · ${p.parte}` }),
          el('p', { class: 'esc-notas__titulo', text: `${i + 1}. ${p.nombre}` }),
          el('p', { text: p.notas }),
          supuestos.some(([c]) => ['cajas', 'deriv', 'puertas', 'red', 'ambigua'].includes(c)) ? el('p', { class: 'esc-notas__aviso', text: 'Saltaste pasos sin responder: los resultados muestran respuestas típicas.' }) : null,
          ...(despuesDe ? [el('p', { class: 'esc-notas__siguiente' }, 'Después: ', el('strong', { text: despuesDe.nombre }))] : []),
        ].filter(Boolean));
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

  // Al volver a un paso, se olvidan sus respuestas y las de los pasos siguientes.
  function irA(i, conservar = false) {
    abortarTodo();
    if (!conservar) {
      for (const [campo, paso] of Object.entries(PRODUCE)) if (paso >= i) delete estado.datos[campo];
      // Las rondas de puertas se producen en dos pasos: al volver al 10, se conserva la primera.
      if (i === 9 && Array.isArray(estado.datos.puertas)) estado.datos.puertas = estado.datos.puertas.slice(0, 1);
      estado.registro = estado.registro.filter((r) => r.paso < i + 1);
    }
    // Puntos: la primera ronda paga 1 con cualquier puerta.
    if (i <= 8) puntosTotal = 0;
    else if (i === 9 && !conservar) puntosTotal = 1;
    setTimeout(() => correr(i), 0);
  }

  function reiniciar() {
    estado.registro = [];
    estado.datos = {};
    puntosTotal = 0;
    borrarGuardado();
    irA(0);
  }

  dibujarBarraPasos();
  correr(0);
})();
