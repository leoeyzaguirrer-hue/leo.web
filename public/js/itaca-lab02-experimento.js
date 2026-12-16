// Laboratorio 02 · La clave relacional «es» (espacio ITACA). Un solo motor con dos modos, según data-modo:
//   · "clase" (zona docente, /itaca/docente/lab-02): Leo lo proyecta y lo conduce con el teclado o el control remoto.
//   · "alumno" (página 1 del laboratorio): cada alumno lo repite a su ritmo, con otros estímulos.
// Nada avanza solo: se avanza con el botón "Siguiente", el teclado o el control remoto.
// Especificación: docs/itaca/contenido/02-clave-es.md, página "1 · El experimento".
// Respeta la CSP: sin onclick, sin scripts ni estilos en línea (los estilos se asignan por CSSOM).
// Estilos: src/styles/itaca-lab01.css (estructura común) y src/styles/itaca-lab02.css (lo propio de este laboratorio).
// Solo el alumno guarda algo en su navegador (su paso y sus respuestas); el docente no guarda nada.
//
// Teclas: → / espacio / AvPág / Enter avanzar · ← / RePág paso anterior · 1 2 3 elegir · F pantalla completa
//         I índice · N notas · P pausa (alumno) · R reiniciar · Esc cerrar paneles.
(() => {
  'use strict';

  const escena = document.querySelector('[data-lab02]');
  if (!escena) return;

  const ALUMNO = escena.dataset.modo === 'alumno';
  const t = (clase, alumno) => (ALUMNO ? alumno : clase);
  const SVGNS = 'http://www.w3.org/2000/svg';
  const ABORT = Symbol('abort');

  // ---------- Estímulos ----------
  // Dibujos propios de trazo simple (provisionales; los definitivos se definen en Claude Design). Nada de emojis.
  const OBJETOS = {
    perro: { nombre: 'perro', art: 'el', un: 'un', gen: 'm', d: 'M13 10 H27 Q32 10 32 16 V24 Q32 33 20 33 Q8 33 8 24 V16 Q8 10 13 10 Z M8 13 Q2 15 3 28 Q8 28 9 22 M32 13 Q38 15 37 28 Q32 28 31 22 M15 19 h0.01 M25 19 h0.01 M17 26 H23 M20 24 V26' },
    pelota: { nombre: 'pelota', art: 'la', un: 'una', gen: 'f', d: 'M5 20 a15 15 0 1 0 30 0 a15 15 0 1 0 -30 0 M6 14 Q20 20 34 14 M6 26 Q20 20 34 26' },
    zapato: { nombre: 'zapato', art: 'el', un: 'un', gen: 'm', d: 'M4 24 V13 H12 L14 18 L28 22 Q36 23 36 28 V30 H4 Z M4 30 H36' },
    manzana: { nombre: 'manzana', art: 'la', un: 'una', gen: 'f', d: 'M20 12 Q9 8 7 20 Q6 33 16 34 Q20 33 24 34 Q34 33 33 20 Q31 8 20 12 Z M20 12 Q20 7 23 4 M20 12 Q26 6 30 8' },
    arbol: { nombre: 'árbol', art: 'el', un: 'un', gen: 'm', d: 'M7 15 a13 11 0 1 0 26 0 a13 11 0 1 0 -26 0 M20 26 V36 M15 36 H25' },
    gato: { nombre: 'gato', art: 'el', un: 'un', gen: 'm', d: 'M9 8 L15 13 H25 L31 8 V24 Q31 33 20 33 Q9 33 9 24 Z M15 21 h0.01 M25 21 h0.01 M20 25 L18 27 M20 25 L22 27 M3 23 L9 24 M37 23 L31 24' },
    silla: { nombre: 'silla', art: 'la', un: 'una', gen: 'f', d: 'M12 5 V21 M12 21 H30 M12 12 H26 M26 12 V21 M30 21 V35 M12 21 V35' },
    llave: { nombre: 'llave', art: 'la', un: 'una', gen: 'f', d: 'M8 14 a6 6 0 1 0 12 0 a6 6 0 1 0 -12 0 M20 14 H35 M30 14 V20 M35 14 V19' },
    pan: { nombre: 'pan', art: 'el', un: 'un', gen: 'm', d: 'M5 26 Q5 12 20 12 Q35 12 35 26 Q35 30 31 30 H9 Q5 30 5 26 Z M13 17 L16 22 M20 15 L23 21 M27 17 L29 23' },
    flor: { nombre: 'flor', art: 'la', un: 'una', gen: 'f', d: 'M17 17 Q12 8 20 5 Q28 8 23 17 M23 20 Q32 15 35 20 Q32 25 23 20 M17 20 Q8 25 5 20 Q8 15 17 20 M17 23 Q15 32 20 35 Q25 32 23 23 M20 20 h0.01 M20 26 V38' },
  };
  // Símbolos sin significado. Se dibujan (no son letras de ninguna fuente) y no se parecen a =, ≈, → ni +.
  const SIMBOLOS = {
    crel: ALUMNO
      ? { nombre: 'símbolo de rombo con punto', d: 'M20 4 L36 20 L20 36 L4 20 Z', punto: true }
      : { nombre: 'símbolo de rombo dentro de rombo', d: 'M20 4 L36 20 L20 36 L4 20 Z M20 13 L27 20 L20 27 L13 20 Z' },
    cont: ALUMNO
      ? { nombre: 'símbolo de cuadrado dentro de cuadrado', d: 'M6 6 H34 V34 H6 Z M14 14 H26 V26 H14 Z' }
      : { nombre: 'símbolo de dos cuadrados superpuestos', d: 'M6 6 H24 V24 H6 Z M16 16 H34 V34 H16 Z' },
  };
  // Papeles. Clase: DAX = manzana, ZEMO con DAX, LUFI = perro. Alumno: KORB = pan, NAFI con KORB, TEBU = gato.
  const CFG = ALUMNO
    ? { w1: 'KORB', w2: 'NAFI', w3: 'TEBU', obj1: 'pan', obj3: 'gato', objs: ['gato', 'silla', 'llave', 'pan', 'flor'], funcion: 'se come', funciones: ['se come', 'es un alimento', 'se hornea'], sonido: 'maúlla', sonidoCom: '¿Un TEBU maúlla?' }
    : { w1: 'DAX', w2: 'ZEMO', w3: 'LUFI', obj1: 'manzana', obj3: 'perro', objs: ['perro', 'pelota', 'zapato', 'manzana', 'arbol'], funcion: 'se come', funciones: ['se come', 'es una fruta', 'crece en árboles'], sonido: 'ladra', sonidoCom: '¿Un LUFI ladra?' };
  const O1 = OBJETOS[CFG.obj1];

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

  // Un estímulo se nombra con un código: "o:perro" (dibujo), "p:perro" (la palabra «perro»), "w:DAX" (palabra sin sentido),
  // "s:crel" / "s:cont" (símbolos).
  function dibujo(id, clase = 'estimulo--grande') {
    const [tipo, clave] = id.split(':');
    if (tipo === 'w') return el('span', { class: 'estimulo estimulo--silaba estimulo--palabra', text: clave });
    if (tipo === 'p') return el('span', { class: 'estimulo estimulo--silaba estimulo--palabra estimulo--comun', text: clave });
    const def = tipo === 'o' ? OBJETOS[clave] : SIMBOLOS[clave];
    const s = svg('svg', { viewBox: '0 0 40 40', width: '100%', height: '100%', 'aria-hidden': 'true', focusable: 'false' });
    s.append(svg('path', { d: def.d, class: 'estimulo__trazo' }));
    if (def.punto) s.append(svg('circle', { cx: 20, cy: 20, r: 2.6, class: 'estimulo__relleno' }));
    return el('span', { class: `estimulo estimulo--figura estimulo--${tipo === 'o' ? 'objeto' : 'simbolo'} ${clase}`.trim(), role: 'img', 'aria-label': tipo === 'o' ? `dibujo de ${def.art} ${def.nombre}` : def.nombre }, s);
  }
  // Texto alternativo de una frase, sin revelar el significado del símbolo.
  function textoAlt(ids) {
    return ids
      .map((id) => {
        const [tipo, clave] = id.split(':');
        if (tipo === 'w' || tipo === 'p') return clave;
        if (tipo === 'o') return `dibujo de ${OBJETOS[clave].art} ${OBJETOS[clave].nombre}`;
        return SIMBOLOS[clave].nombre;
      })
      .join(', ');
  }
  function frase(ids, clase = '') {
    return el('div', { class: `frase ${clase}`.trim(), role: 'img', 'aria-label': textoAlt(ids) }, ids.map((id) => dibujo(id, 'estimulo--medio')));
  }
  const F = (a, s, b) => [a, `s:${s}`, b];
  // Una frase del registro: con sus dibujos si se guardaron, o como texto.
  const filaFrase = (r, clase = 'frase--chica') => (r.ids ? frase(r.ids, clase) : el('span', { class: 'frase-texto', text: r.frase }));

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
    el('p', { class: 'esc-titulo' }, emblema, el('span', { class: 'esc-titulo__texto' }, el('span', { class: 'esc-lab', text: 'Laboratorio 02 de 09' }), el('span', { class: 'esc-nombre', text: 'La clave relacional «es»' }))),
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

  // ---------- Ensayos con opciones de texto ----------
  const VF = [
    { id: 'v', texto: 'Verdadero' },
    { id: 'f', texto: 'Falso' },
  ];
  const NS = { id: 'ns', texto: 'No se puede saber' };
  const SINO = [
    { id: 'si', texto: 'Sí' },
    { id: 'no', texto: 'No' },
  ];
  const textoOpcion = (id) => ({ v: 'Verdadero', f: 'Falso', ns: 'No se puede saber', si: 'Sí', no: 'No' })[id];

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
        el('div', { class: 'ensayo-cabecera' }, el('p', { class: 'diapo-etiqueta', text: etiqueta }), el('div', { class: 'ensayo-cabecera__fila' }, puntos(total, hecho))),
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

  // Cuatro tipos de opciones: la tercera siempre es «No se puede saber»; las otras dos cambian de lugar.
  const opcionesPrueba = (dos) => [...barajar(dos), NS];

  // Ronda de prueba sin retroalimentación. ensayos: [{tipo, ids (frase) | texto, opciones, consistente, marcoExtra}]
  async function rondaPrueba({ etiqueta, fase, ensayos, marcoBase }) {
    const marco = [];
    if (marcoBase) marco.push(frase(marcoBase, 'frase--fija'));
    let hechas = 0;
    for (const e of ensayos) {
      if (e.marcoExtra) marco.push(frase(e.marcoExtra, 'frase--fija'));
      const pregunta = e.ids ? frase(e.ids, 'frase--grande') : el('p', { class: 'ensayo-texto-pregunta', text: e.texto });
      const r = await presentarEnsayo({ etiqueta, total: ensayos.length, hecho: hechas, marco: marco.slice(), pregunta, opciones: opcionesPrueba(e.opciones) });
      estado.registro.push({ fase, tipo: e.tipo, ids: e.ids || null, frase: e.ids ? textoAlt(e.ids) : e.texto, eleccion: r.eleccion, consistente: e.consistente == null ? null : r.eleccion === e.consistente, latencia: Math.round(r.latencia) });
      r.boton.classList.add('opcion--elegida');
      await esperar(500);
      mostrar();
      await esperar(250);
      hechas++;
    }
  }
  const registroDe = (fase) => estado.registro.filter((r) => r.fase === fase);

  // ---------- Escenas de animación (el niño y su papá) ----------
  // Las dos versiones usan la misma animación. El alumno la ve además con un texto debajo.
  function persona(x, base, cabeza, alto, color) {
    const g = svg('g', { class: `fig fig--${color}` });
    g.append(svg('circle', { cx: x, cy: base - alto - cabeza, r: cabeza, class: 'fig__cabeza' }));
    g.append(svg('path', { d: `M${x - cabeza * 1.1} ${base} V${base - alto * 0.7} Q${x - cabeza * 1.1} ${base - alto - 2} ${x} ${base - alto - 2} Q${x + cabeza * 1.1} ${base - alto - 2} ${x + cabeza * 1.1} ${base - alto * 0.7} V${base} Z`, class: 'fig__cuerpo' }));
    g.append(svg('path', { d: `M${x - cabeza * 0.45} ${base - alto - cabeza + cabeza * 0.15} h0.01 M${x + cabeza * 0.45} ${base - alto - cabeza + cabeza * 0.15} h0.01 M${x - cabeza * 0.35} ${base - alto - cabeza + cabeza * 0.6} Q${x} ${base - alto - cabeza + cabeza * 0.9} ${x + cabeza * 0.35} ${base - alto - cabeza + cabeza * 0.6}`, class: 'fig__cara' }));
    return g;
  }

  // lugar: 'sala' | 'parque' | 'libro' | 'juguete'. Devuelve el SVG; el anillo marca lo que se señala.
  function dibujarEscena({ objeto, lugar = 'sala', senala = null }) {
    const s = svg('svg', { viewBox: '0 0 640 270', class: 'nino-escena', role: 'img', 'aria-label': 'Nico, un niño pequeño, y su papá' });
    s.append(svg('line', { x1: 10, y1: 240, x2: 630, y2: 240, class: 'esc-suelo' }));
    const OB = OBJETOS[objeto];
    let escala = 2;
    if (lugar === 'libro') {
      s.append(svg('rect', { x: 235, y: 90, width: 170, height: 130, rx: 10, class: 'esc-libro' }));
      s.append(svg('path', { d: 'M320 90 V220', class: 'esc-libro__lomo' }));
      escala = 1.6;
    } else if (lugar === 'juguete') {
      s.append(svg('rect', { x: 262, y: 205, width: 116, height: 14, rx: 5, class: 'esc-libro' }));
      escala = 1.5;
    } else if (lugar === 'parque') {
      escala = 2.6;
    } else {
      s.append(svg('rect', { x: 250, y: 205, width: 140, height: 12, rx: 5, class: 'esc-libro' }));
    }
    const tam = 40 * escala;
    const base = lugar === 'parque' ? 240 : lugar === 'libro' ? 155 + tam / 2 : 205;
    const g = svg('g', { transform: `translate(${320 - tam / 2} ${base - tam}) scale(${escala})`, class: 'esc-objeto' });
    g.append(svg('path', { d: OB.d, class: 'estimulo__trazo' }));
    s.append(g);
    const cx = 320;
    const cy = base - tam / 2;
    if (senala) s.append(svg('circle', { cx, cy, r: tam / 2 + 14, class: 'esc-anillo' }));
    s.append(persona(110, 240, 26, 100, 'papa'));
    s.append(persona(530, 240, 19, 56, 'nico'));
    if (senala === 'nico') s.append(svg('path', { d: `M510 190 L${cx + tam / 2 + 14} ${cy + 10}`, class: 'esc-brazo' }));
    if (senala === 'papa') s.append(svg('path', { d: `M132 150 L${cx - tam / 2 - 14} ${cy + 10}`, class: 'esc-brazo' }));
    return s;
  }

  // Un diálogo: líneas de papá (izquierda) y de Nico (derecha). Salen una a una (la animación se apaga con movimiento reducido).
  function dialogo(lineas) {
    const caja = el('div', { class: 'dialogo' });
    lineas.forEach((l, i) => {
      const b = el('p', { class: `dialogo__linea dialogo__linea--${l.quien}${l.accion ? ' dialogo__linea--accion' : ''}` });
      b.append(el('span', { class: 'dialogo__quien', text: l.quien === 'papa' ? 'Papá' : 'Nico' }));
      b.append(rt(l.texto, 'span', 'dialogo__texto'));
      b.style.animationDelay = `${0.35 + i * 0.9}s`;
      caja.append(b);
    });
    return caja;
  }

  function contadorEjemplos(n) {
    return el('p', { class: 'ejemplos', 'aria-live': 'polite' }, 'Ejemplos: ', el('strong', { text: String(n) }));
  }

  function escenaNino({ etiqueta, titulo, objeto, lugar, senala, lineas, ejemplo, subtitulo }) {
    const partes = [dibujarEscena({ objeto, lugar, senala }), dialogo(lineas)];
    if (ALUMNO && subtitulo) partes.push(el('p', { class: 'subtitulo', text: subtitulo }));
    if (ejemplo != null) partes.unshift(contadorEjemplos(ejemplo));
    diapo({ etiqueta, titulo, extra: el('div', { class: 'nino' }, partes), clase: 'diapo--nino' });
  }

  // ---------- Diagrama: palabra → dibujo (flecha sólida) y dibujo → «?» (punteada) ----------
  function diagramaArbol(estadoFlecha) {
    // estadoFlecha: 'pregunta' (punteada) | 'derivada' (sólida, "derivada")
    const s = svg('svg', { viewBox: '0 0 620 250', class: 'diag-arbol', role: 'img', 'aria-label': estadoFlecha === 'derivada' ? 'La palabra árbol lleva al dibujo del árbol (enseñado) y el dibujo del árbol lleva a la palabra árbol (derivada)' : 'La palabra árbol lleva al dibujo del árbol (enseñado). El dibujo del árbol lleva a un signo de pregunta (nunca enseñado)' });
    const defs = svg('defs');
    for (const [id, clase] of [
      ['a-ens', 'punta--ens'],
      ['a-der', 'punta--der'],
      ['a-preg', 'punta--preg'],
    ]) {
      const mk = svg('marker', { id, viewBox: '0 0 10 10', refX: '9', refY: '5', markerWidth: '7', markerHeight: '7', orient: 'auto-start-reverse' });
      mk.append(svg('path', { d: 'M0 0 L10 5 L0 10 z', class: clase }));
      defs.append(mk);
    }
    s.append(defs);
    const caja = (x, y, texto) => {
      s.append(svg('rect', { x: x - 60, y: y - 34, width: 120, height: 68, rx: 14, class: 'diag-caja' }));
      const tx = svg('text', { x, y: y + 8, 'text-anchor': 'middle', class: 'diag-palabra' });
      tx.textContent = texto;
      s.append(tx);
    };
    const dib = (x, y) => {
      s.append(svg('rect', { x: x - 44, y: y - 44, width: 88, height: 88, rx: 14, class: 'diag-caja' }));
      const g = svg('g', { transform: `translate(${x - 30} ${y - 30}) scale(1.5)` });
      g.append(svg('path', { d: OBJETOS.arbol.d, class: 'estimulo__trazo' }));
      s.append(g);
    };
    caja(90, 70, '«árbol»');
    dib(310, 70);
    s.append(svg('line', { x1: 156, y1: 70, x2: 256, y2: 70, class: 'diag-linea diag-linea--ens', 'marker-end': 'url(#a-ens)' }));
    const e1 = svg('text', { x: 206, y: 52, 'text-anchor': 'middle', class: 'diag-rotulo' });
    e1.textContent = 'enseñado';
    s.append(e1);
    // segundo tramo: dibujo → «árbol» (derivado) o «?» (pregunta)
    dib(310, 190);
    if (estadoFlecha === 'derivada') {
      caja(530, 190, '«árbol»');
      s.append(svg('line', { x1: 360, y1: 190, x2: 462, y2: 190, class: 'diag-linea diag-linea--der', 'marker-end': 'url(#a-der)' }));
      const e2 = svg('text', { x: 411, y: 172, 'text-anchor': 'middle', class: 'diag-rotulo diag-rotulo--der' });
      e2.textContent = 'derivada';
      s.append(e2);
    } else {
      caja(530, 190, '?');
      s.append(svg('line', { x1: 360, y1: 190, x2: 462, y2: 190, class: 'diag-linea diag-linea--preg', 'marker-end': 'url(#a-preg)' }));
      const e2 = svg('text', { x: 411, y: 172, 'text-anchor': 'middle', class: 'diag-rotulo' });
      e2.textContent = 'nunca enseñado';
      s.append(e2);
    }
    return s;
  }

  // ---------- La red de la clave: palabras, dibujos y relaciones ----------
  // nodos: id → {x, y, tipo: 'w'|'o'|'texto', clave}. Las relaciones se encienden por separado.
  const REL = {
    ens: { clase: 'rel--ens', punta: 'url(#r-ens)' },
    der: { clase: 'rel--der', punta: 'url(#r-der)' },
    no: { clase: 'rel--no', punta: '' },
  };
  function crearRed({ nodos, relaciones, ancho = 640, alto = 300, etiquetaAria }) {
    const s = svg('svg', { viewBox: `0 0 ${ancho} ${alto}`, class: 'red-crel', role: 'img', 'aria-label': etiquetaAria || 'Red de relaciones' });
    const defs = svg('defs');
    for (const [id, clase] of [
      ['r-ens', 'punta--ens'],
      ['r-der', 'punta--der'],
    ]) {
      const mk = svg('marker', { id, viewBox: '0 0 10 10', refX: '9', refY: '5', markerWidth: '8', markerHeight: '8', markerUnits: 'userSpaceOnUse', orient: 'auto' });
      mk.append(svg('path', { d: 'M0 0 L10 5 L0 10 z', class: clase }));
      defs.append(mk);
    }
    s.append(defs);
    const capaLineas = svg('g');
    const capaNodos = svg('g');
    s.append(capaLineas, capaNodos);
    const mapa = new Map();
    for (const r of relaciones) {
      const a = nodos[r.de];
      const b = nodos[r.a];
      const dx = b.x - a.x;
      const dy = b.y - a.y;
      const largo = Math.hypot(dx, dy) || 1;
      const ra = a.r || 40;
      const rb = b.r || 40;
      const x1 = a.x + (dx / largo) * ra;
      const y1 = a.y + (dy / largo) * ra;
      const x2 = b.x - (dx / largo) * (rb + (r.tipo === 'no' ? 0 : 6));
      const y2 = b.y - (dy / largo) * (rb + (r.tipo === 'no' ? 0 : 6));
      let nodo;
      if (r.curva) {
        const mx = (x1 + x2) / 2;
        const my = (y1 + y2) / 2;
        nodo = svg('path', { d: `M${x1} ${y1} Q${mx + (-dy / largo) * r.curva} ${my + (dx / largo) * r.curva} ${x2} ${y2}`, class: `rel ${REL[r.tipo].clase} oculto-red`, 'marker-end': REL[r.tipo].punta || null });
      } else {
        nodo = svg('line', { x1, y1, x2, y2, class: `rel ${REL[r.tipo].clase} oculto-red`, 'marker-end': REL[r.tipo].punta || null });
      }
      if (!nodo.getAttribute('marker-end')) nodo.removeAttribute('marker-end');
      mapa.set(r.id, nodo);
      capaLineas.append(nodo);
      if (r.rotulo) {
        const tx = svg('text', { x: (x1 + x2) / 2 + (r.rx || 0), y: (y1 + y2) / 2 + (r.ry || -10), 'text-anchor': 'middle', class: `rel-rotulo rel-rotulo--${r.tipo} oculto-red` });
        tx.textContent = r.rotulo;
        mapa.set(`${r.id}:rotulo`, tx);
        capaLineas.append(tx);
      }
    }
    for (const n of Object.values(nodos)) {
      const g = svg('g', { class: 'red-crel__nodo' });
      if (n.tipo === 'o') {
        g.append(svg('circle', { cx: n.x, cy: n.y, r: n.r || 40, class: 'red-crel__circulo' }));
        const t0 = svg('g', { transform: `translate(${n.x - 24} ${n.y - 24}) scale(1.2)` });
        t0.append(svg('path', { d: OBJETOS[n.clave].d, class: 'estimulo__trazo' }));
        g.append(t0);
      } else {
        const w = Math.max(84, n.clave.length * 15 + 34);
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
    };
  }

  // Funciones (lo que se sabe de una cosa) alrededor de un nodo.
  function chips(lista, clase = '') {
    return el('ul', { class: `funciones ${clase}`.trim() }, lista.map((txt) => el('li', { text: txt })));
  }

  // ---------- Red del experimento (paso 11) ----------
  function redExperimento() {
    const nodos = {
      zemo: { x: 90, y: 150, tipo: 'w', clave: CFG.w2, r: 42 },
      dax: { x: 310, y: 150, tipo: 'w', clave: CFG.w1, r: 42 },
      fruta: { x: 540, y: 150, tipo: 'o', clave: CFG.obj1, r: 44 },
      otro: { x: 310, y: 268, tipo: 'o', clave: CFG.obj3, r: 36 },
    };
    return crearRed({
      nodos,
      alto: 320,
      etiquetaAria: `Red: ${CFG.w1} se relaciona con ${O1.art} ${O1.nombre} en las dos direcciones; ${CFG.w2} con ${CFG.w1} y con ${O1.art} ${O1.nombre}; ${CFG.w1} no es ${OBJETOS[CFG.obj3].art} ${OBJETOS[CFG.obj3].nombre}`,
      relaciones: [
        { id: 'dax-fruta', de: 'dax', a: 'fruta', tipo: 'ens', curva: -22 },
        { id: 'fruta-dax', de: 'fruta', a: 'dax', tipo: 'der', curva: -22, rotulo: 'mutua', ry: 36 },
        { id: 'zemo-dax', de: 'zemo', a: 'dax', tipo: 'ens' },
        { id: 'zemo-fruta', de: 'zemo', a: 'fruta', tipo: 'der', curva: 92, rotulo: 'combinatoria', ry: 70 },
        { id: 'dax-otro', de: 'dax', a: 'otro', tipo: 'no', rotulo: 'no es', rx: 34, ry: 0 },
      ],
    });
  }

  // ---------- Versión del alumno: guardado, bienvenida, pausa y resumen ----------
  const CLAVE_GUARDADO = 'itaca-lab02-alumno-v1';
  const CAMPOS = ['fase', 'tipo', 'ids', 'frase', 'eleccion', 'consistente', 'latencia'];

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
      const valido = g.registro.every((r) => r && typeof r.fase === 'string' && typeof r.tipo === 'string' && (r.ids === null || r.ids === undefined || (Array.isArray(r.ids) && r.ids.every((x) => typeof x === 'string' && /^[a-zñáéíóúü]+:[\wñáéíóúü ]+$/i.test(x)))) && typeof r.frase === 'string' && typeof r.eleccion === 'string' && (r.consistente === null || typeof r.consistente === 'boolean') && Number.isFinite(r.latencia));
      return valido ? g : null;
    } catch (e) {
      return null;
    }
  }

  async function bienvenida() {
    const guardado = leerGuardado();
    const chipsB = ['Sin ayuda y sin tomar notas', 'Tus respuestas se guardan solo en tu navegador'].map((txt) => el('span', { class: 'il-chip il-chip--open', text: txt }));
    const pasos = [
      ['Miras', 'Una animación corta: cómo un niño aprende la palabra «es».'],
      ['Aprendes y pruebas', 'Aprendes un símbolo nuevo y, sin ayuda, respondes preguntas con palabras que nunca viste.'],
      ['Comparas', 'Lo mismo con otro símbolo, y al final ves qué hizo cada uno.'],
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
      etiqueta: 'Laboratorio 02 de 09',
      titulo: 'La clave relacional «es»',
      cuerpo: ['Ya lo viste en clase. Ahora lo haces tú, a tu ritmo y con **otros símbolos y palabras**.'],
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
    const prueba = registroDe('prueba');
    const contraste = registroDe('contraste');
    const fila = (r) =>
      el(
        'li',
        { class: 'resumen-fila' },
        filaFrase(r),
        el('span', { class: 'resumen-fila__resp', text: textoOpcion(r.eleccion) }),
        el('span', { class: `resumen-fila__tag${r.consistente ? ' resumen-fila__tag--si' : ''}`, text: r.consistente == null ? '' : r.consistente ? 'Como diría la clave' : 'Distinta' }),
      );
    const otraVez = el('button', { type: 'button', class: 'il-btn il-btn--secondary', text: 'Repetir el experimento' });
    otraVez.addEventListener('click', () => reiniciar());
    const seguir = el('a', { class: 'il-btn il-btn--primary', href: URL_SIGUIENTE }, 'Seguir con el laboratorio', ico('arrow'));
    diapo({
      etiqueta: 'Fin',
      titulo: 'Así respondiste',
      cuerpo: ['Con el símbolo que aprendiste, estas fueron tus respuestas a lo que nadie te enseñó:'],
      extra: [
        el('ul', { class: 'resumen-lista' }, prueba.map(fila)),
        el('p', { class: 'diapo-texto' }, 'Con el símbolo que nunca aprendiste:'),
        el('ul', { class: 'resumen-lista' }, contraste.map(fila)),
        el('p', { class: 'resumen-nota', text: `No hay respuestas buenas o malas en las pruebas. «Como diría la clave» marca lo que habría respondido alguien que usa el símbolo como «es». En la página «Qué acaba de pasar» lo vemos con calma.` }),
        el('p', { class: 'fin-acciones' }, seguir, otraVez),
      ],
      clase: 'diapo--red',
    });
  }

  // ---------- Los pasos ----------
  // Entrenamiento del símbolo (paso 8): seis frases verdaderas o falsas, en las dos direcciones.
  function ensayosEntrenamiento() {
    const [o0, o1, o2, o3, o4] = CFG.objs;
    const D = (o) => `o:${o}`;
    const P = (o) => `p:${OBJETOS[o].nombre}`;
    return [
      { ids: F(P(o0), 'crel', D(o0)), correcta: 'v' },
      { ids: F(P(o1), 'crel', D(o2)), correcta: 'f' },
      { ids: F(D(o3), 'crel', P(o3)), correcta: 'v' },
      { ids: F(P(o4), 'crel', D(o0)), correcta: 'f' },
      { ids: F(P(o2), 'crel', D(o2)), correcta: 'v' },
      { ids: F(D(o1), 'crel', P(o0)), correcta: 'f' },
    ];
  }
  // Orden aleatorio sin tres respuestas iguales seguidas.
  function ordenar(lista) {
    for (let i = 0; i < 300; i++) {
      const o = barajar(lista);
      if (o.every((e, k) => k < 2 || !(e.correcta === o[k - 1].correcta && e.correcta === o[k - 2].correcta))) return o;
    }
    return barajar(lista);
  }

  async function pasoAprender() {
    const etiqueta = t('Aprendan el símbolo', 'Aprende el símbolo');
    // Instrucción explícita antes de la primera ronda (16 dic 2026: nada misterioso).
    diapo({
      etiqueta,
      titulo: 'Cómo se aprende el símbolo',
      cuerpo: [
        t('Van a ver frases con el símbolo entre dos dibujos. En cada una, decidan si es **verdadera** o **falsa**.', 'Vas a ver frases con el símbolo entre dos dibujos. En cada una, decide si es **verdadera** o **falsa**.'),
        t('Al principio no saben qué significa: tendrán que adivinar. Después de cada respuesta les diremos si acertaron.', 'Al principio no sabes qué significa: tendrás que adivinar. Después de cada respuesta te diremos si acertaste.'),
        t('Con esos avisos van a **descubrir qué significa el símbolo**. Para seguir, hay que acertar una ronda completa.', 'Con esos avisos vas a **descubrir qué significa el símbolo**. Para seguir, hay que acertar una ronda completa.'),
      ],
      extra: el('div', { class: 'simbolo-solo' }, dibujo('s:crel', 'estimulo--grande')),
    });
    await esperarAvance('→ empezar');
    let vuelta = 0;
    for (;;) {
      vuelta++;
      const ensayos = ordenar(ensayosEntrenamiento());
      let aciertos = 0;
      for (let i = 0; i < ensayos.length; i++) {
        const e = ensayos[i];
        const r = await presentarEnsayo({ etiqueta, total: ensayos.length, hecho: i, pregunta: frase(e.ids, 'frase--grande'), opciones: VF });
        const ok = r.eleccion === e.correcta;
        if (ok) aciertos++;
        estado.registro.push({ fase: 'aprender', tipo: 'entrenamiento', ids: e.ids, frase: textoAlt(e.ids), eleccion: r.eleccion, consistente: ok, latencia: Math.round(r.latencia) });
        r.caja.classList.add('ensayo--respondido');
        if (ok) {
          r.boton.classList.add('opcion--bien');
          marcar(r.boton, true);
          mensaje(r.feedback, true, '¡Correcto!');
        } else {
          r.boton.classList.add('opcion--mal');
          marcar(r.boton, false);
          mensaje(r.feedback, false, `No. Era ${e.correcta === 'v' ? 'verdadero' : 'falso'}.`);
        }
        await esperar(ok ? 1000 : 1900);
        mostrar();
        await esperar(250);
      }
      if (aciertos === ensayos.length) break;
      diapo({ etiqueta, titulo: `${aciertos} de ${ensayos.length}. Otra ronda.`, cuerpo: ['Para seguir hay que acertar toda la ronda. Va en otro orden.'] });
      await esperarAvance('→ otra ronda');
    }
  }

  // Escenas de «es» para el paso 3: cuatro objetos × dos direcciones, alternando.
  const EJEMPLOS_ES = [
    ['pelota', 'palabra'],
    ['perro', 'objeto'],
    ['zapato', 'palabra'],
    ['manzana', 'objeto'],
    ['pelota', 'objeto'],
    ['perro', 'palabra'],
    ['zapato', 'objeto'],
    ['manzana', 'palabra'],
  ];
  const esteEse = (o) => (OBJETOS[o].gen === 'f' ? 'Esa' : 'Ese');

  async function pasoEjemplos() {
    for (let i = 0; i < EJEMPLOS_ES.length; i++) {
      const [obj, dir] = EJEMPLOS_ES[i];
      const O = OBJETOS[obj];
      const lineas =
        dir === 'palabra'
          ? [
              { quien: 'papa', texto: `¿Dónde está ${O.art} **${O.nombre}**?` },
              { quien: 'nico', texto: `(señala ${O.art} ${O.nombre})`, accion: true },
              { quien: 'papa', texto: `¡Sí! ${esteEse(obj)} **es** ${O.art} ${O.nombre}.` },
            ]
          : [
              { quien: 'papa', texto: '¿Qué **es** esto?' },
              { quien: 'nico', texto: `¡${cap(O.nombre)}!` },
              { quien: 'papa', texto: `¡Muy bien, **es** ${O.un} ${O.nombre}!` },
            ];
      escenaNino({
        etiqueta: 'Mira lo que pasa',
        titulo: 'Cómo se aprende «es»',
        objeto: obj,
        senala: dir === 'palabra' ? 'nico' : 'papa',
        lineas,
        ejemplo: i + 1,
        subtitulo: dir === 'palabra' ? `Nico oye la palabra «${O.nombre}» y señala el objeto.` : `Nico ve el objeto y dice la palabra «${O.nombre}».`,
      });
      await esperarAvance(i < EJEMPLOS_ES.length - 1 ? '→ siguiente ejemplo' : '→ ver todos');
    }
    const mini = el('div', { class: 'miniaturas' }, EJEMPLOS_ES.map(([obj]) => dibujo(`o:${obj}`, 'estimulo--chico estimulo--objeto')));
    diapo({ etiqueta: 'Mira lo que pasa', titulo: 'Y así, miles de veces', cuerpo: ['Con muchos objetos distintos, siempre en las dos direcciones.'], extra: [contadorEjemplos(8), mini] });
    await esperarAvance();
  }

  async function pasoUnaDireccion() {
    const escenas = [
      ['parque', 'En el parque'],
      ['libro', 'En un libro'],
      ['juguete', 'Un árbol de juguete'],
    ];
    for (const [lugar, titulo] of escenas) {
      escenaNino({
        etiqueta: 'Una palabra nueva',
        titulo,
        objeto: 'arbol',
        lugar,
        senala: 'nico',
        lineas: [
          { quien: 'papa', texto: '¿Dónde está el **árbol**?' },
          { quien: 'nico', texto: '(señala el árbol)', accion: true },
          { quien: 'papa', texto: '¡Muy bien!' },
        ],
        subtitulo: 'Nico oye «árbol» y señala el árbol. Nadie le pregunta «¿qué es esto?» frente a un árbol.',
      });
      await esperarAvance('→ siguiente escena');
    }
    diapo({
      etiqueta: 'Una palabra nueva',
      titulo: 'Qué aprendió y qué no',
      extra: el(
        'div',
        { class: 'franja' },
        el('p', { class: 'franja__si' }, el('strong', { text: 'Aprendió: ' }), 'oye «árbol» → señala el árbol.'),
        el('p', { class: 'franja__no' }, el('strong', { text: 'No aprendió: ' }), 've un árbol → dice «árbol».'),
      ),
    });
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

  const PASOS = [
    {
      parte: 'Inicio',
      nombre: 'Portada',
      notas: 'Recuerda el lab 01 en una frase ("la semana pasada vimos que aprendemos más de lo que nos enseñan"). Hoy la pregunta es: ¿qué le dice a nuestra conducta cómo relacionar?',
      async ejecutar() {
        if (ALUMNO) return bienvenida();
        diapo({
          etiqueta: 'Laboratorio 02',
          titulo: 'La clave relacional «es»',
          cuerpo: ['Hoy vamos a aprender un símbolo que no significa nada. Y vamos a ver qué pasa cuando empieza a significar algo.'],
          extra: el('div', { class: 'portada-es' }, el('span', { class: 'portada-es__es', text: 'es' }), el('div', { class: 'portada-estimulos' }, [dibujo('o:manzana'), dibujo('w:DAX'), dibujo('o:perro'), dibujo('w:ZEMO')])),
          clase: 'diapo--portada',
        });
        await esperarAvance('→ empezar', 'Empezar');
      },
    },
    {
      parte: 'Inicio',
      nombre: '¿Qué sabes de un DAX?',
      notas: 'Recoge respuestas en voz alta durante un minuto ("se come", "es una fruta", "crece en un árbol", "puede ser roja"). Que alguien diga "no sé nada, nunca lo vi" también sirve. Cada clic muestra una respuesta típica; no hace falta mostrarlas todas. No expliques nada todavía: se vuelve a esta pregunta en el paso 14.',
      async ejecutar() {
        const respuestas = ALUMNO ? [] : ['se come', 'es una fruta', 'crece en un árbol', 'puede ser roja'].map((txt) => el('li', { class: 'oculto', text: txt }));
        diapo({
          etiqueta: t('Pregunta a la clase', 'Antes de seguir, piénsalo'),
          titulo: `Un ${CFG.w1} es ${O1.un} ${O1.nombre}.`,
          cuerpo: [t(`¿Qué saben de un ${CFG.w1}?`, `¿Qué sabes de un ${CFG.w1}? Piénsalo un momento, sin escribir.`)],
          extra: respuestas.length ? el('div', { class: 'nube' }, el('p', { class: 'nube__centro', text: CFG.w1 }), el('ul', { class: 'nube__lista' }, respuestas)) : null,
          clase: 'diapo--pregunta',
        });
        await revelar(respuestas, '→ mostrar una respuesta típica');
        await esperarAvance();
      },
    },
    {
      parte: 'Cómo se aprende «es»',
      nombre: 'Animación: muchos ejemplos, dos direcciones',
      notas: 'Narra en voz alta. Insiste en que esto no ocurre una vez: un niño escucha y usa «es» miles de veces antes de los tres años. Aquí la animación lo comprime en un minuto. Lo importante: el niño siempre aprende las dos direcciones, con muchos objetos distintos.',
      ejecutar: pasoEjemplos,
    },
    {
      parte: 'Cómo se aprende «es»',
      nombre: 'Animación: una palabra nueva, una sola dirección',
      notas: 'Este es el arreglo principal respecto del laboratorio original: la palabra nueva se enseña en una sola dirección, para que la otra se pueda probar.',
      ejecutar: pasoUnaDireccion,
    },
    {
      parte: 'Cómo se aprende «es»',
      nombre: t('Pregunta a la clase: ¿podrá decirla?', 'Piénsalo: ¿podrá decirla?'),
      notas: 'Deja que la clase prediga. Casi todos dirán "árbol". Pregunta: "¿y por qué están tan seguros, si nunca se lo enseñaron así?".',
      async ejecutar() {
        diapo({
          etiqueta: t('Pregunta a la clase', 'Antes de seguir, piénsalo'),
          titulo: '¿Qué dirá Nico?',
          cuerpo: ['A Nico le enseñaron a señalar el árbol cuando oye «árbol». Nunca le preguntaron «¿qué es esto?» frente a un árbol.', t('Si ahora le muestran un árbol, ¿qué dirá?', 'Si ahora le muestran un árbol, ¿qué dirá?')],
          extra: diagramaArbol('pregunta'),
          clase: 'diapo--pregunta',
        });
        await esperarAvance();
      },
    },
    {
      parte: 'Cómo se aprende «es»',
      nombre: 'Animación: la prueba al revés',
      notas: 'Nombra lo que pasó: Nico respondió en una dirección que nunca se le enseñó. Es la simetría del lab 01, pero ahora con una palabra. Aclara que un niño de un año que todavía no tiene esta historia de muchos ejemplos no lo hace. [verificar: edad aproximada en Lipkens et al., 1993 y Luciano et al., 2007]',
      async ejecutar() {
        escenaNino({
          etiqueta: 'La prueba',
          titulo: 'Otro día, otro lugar',
          objeto: 'arbol',
          lugar: 'parque',
          senala: 'papa',
          lineas: [
            { quien: 'papa', texto: 'Nico, ¿qué **es** esto?' },
            { quien: 'nico', texto: '¡Árbol!' },
            { quien: 'papa', texto: '(solo sonríe: es una prueba)', accion: true },
          ],
          subtitulo: 'El papá no dice nada más: solo una sonrisa.',
        });
        await esperarAvance('→ ver qué pasó');
        diapo({
          etiqueta: 'La prueba',
          titulo: 'Nadie se lo enseñó así',
          cuerpo: ['Nico aprendió a ir de la palabra al árbol. Y respondió del árbol a la palabra.', 'Lo pudo hacer porque antes aprendió muchos «es» en las dos direcciones.'],
          extra: diagramaArbol('derivada'),
        });
        await esperarAvance();
      },
    },
    {
      parte: 'Un símbolo nuevo',
      nombre: 'Presentar el símbolo',
      notas: '"Ustedes ya aprendieron «es» hace muchos años. Vamos a hacer lo mismo que con Nico, pero con un símbolo nuevo y en dos minutos". No digas qué va a significar.',
      async ejecutar() {
        diapo({ etiqueta: 'Un símbolo nuevo', extra: el('div', { class: 'simbolo-solo' }, dibujo('s:crel', 'estimulo--enorme')), cuerpo: ['Este símbolo no significa nada. Todavía.'] });
        await esperarAvance();
      },
    },
    {
      parte: 'Un símbolo nuevo',
      nombre: 'Aprender el símbolo (verdadero o falso)',
      fase: 'aprender',
      notas: 'Casi siempre la clase acierta todo en la primera ronda, y eso es parte del hallazgo (se comenta en el paso 14). Para avanzar hay que acertar una ronda completa de 6; si hay errores, se repite en otro orden.',
      ejecutar: pasoAprender,
    },
    {
      parte: 'Un símbolo nuevo',
      nombre: 'Pregunta: una sola frase nueva',
      notas: 'Deja unos segundos y no recojas respuestas: es solo para anticipar. La ronda siguiente les pregunta cosas concretas.',
      async ejecutar() {
        diapo({
          etiqueta: t('Pregunta a la clase', 'Antes de seguir, piénsalo'),
          titulo: 'Una sola frase nueva',
          cuerpo: [t('¿Qué pueden decir ahora de un ' + CFG.w1 + '?', '¿Qué puedes decir ahora de un ' + CFG.w1 + '?')],
          extra: frase(F(`w:${CFG.w1}`, 'crel', `o:${CFG.obj1}`), 'frase--grande'),
          clase: 'diapo--pregunta',
        });
        await esperarAvance(t('→ empezar la ronda', '→ empezar la ronda'));
      },
    },
    {
      parte: 'Un símbolo nuevo',
      nombre: 'Ronda de prueba con el símbolo',
      fase: 'prueba',
      notas: 'Antes de empezar, di: "aquí no hay respuestas correctas ni incorrectas: digan lo que les parezca". Sin retroalimentación y sin reintento. El segundo ensayo agrega una frase nueva.',
      async ejecutar() {
        diapo({ etiqueta: 'Ronda de prueba', titulo: 'Respondan lo que les parezca', cuerpo: [t('No hay respuestas correctas ni incorrectas. Al final veremos qué pasó.', 'No hay respuestas buenas ni malas. Responde lo que te parezca: al final vemos qué pasó.')] });
        await esperarAvance('→ empezar');
        const w1 = `w:${CFG.w1}`;
        const o1 = `o:${CFG.obj1}`;
        await rondaPrueba({
          etiqueta: 'Ronda de prueba',
          fase: 'prueba',
          marcoBase: F(w1, 'crel', o1),
          ensayos: [
            { tipo: 'mutua', ids: F(o1, 'crel', w1), opciones: VF, consistente: 'v' },
            { tipo: 'combinatoria', ids: F(`w:${CFG.w2}`, 'crel', o1), opciones: VF, consistente: 'v', marcoExtra: F(`w:${CFG.w2}`, 'crel', w1) },
            { tipo: 'combinatoria', ids: F(w1, 'crel', `o:${CFG.obj3}`), opciones: VF, consistente: 'f' },
            { tipo: 'funcion', texto: `¿Un ${CFG.w1} se puede comer?`, opciones: SINO, consistente: 'si' },
          ],
        });
      },
    },
    {
      parte: 'Un símbolo nuevo',
      nombre: 'Resultados con el símbolo',
      notas: '"Les dimos dos frases. Y de cada una sacaron varias cosas que nadie les dijo". Si la clase eligió "No se puede saber" en alguna, también vale: coméntalo en la página 2.',
      async ejecutar() {
        const red = redExperimento();
        const respuestas = registroDe('prueba');
        const lista = el(
          'ul',
          { class: 'resultado-lista' },
          respuestas.map((r) => el('li', { class: r.consistente ? 'resultado--si' : 'resultado--no' }, filaFrase(r), el('strong', { text: textoOpcion(r.eleccion) }), el('span', { class: 'resultado__tipo', text: ({ mutua: 'Implicación mutua', combinatoria: 'Implicación combinatoria', funcion: 'Transformación de funciones' })[r.tipo] }))),
        );
        const f1 = chips(CFG.funciones, 'funciones--base oculto');
        const f2 = chips(CFG.funciones, 'funciones--copia oculto');
        const cap1 = el('p', { class: 'red-pie', text: 'Les dimos una sola frase con el símbolo.' });
        diapo({
          etiqueta: '¿Qué pasó?',
          titulo: t('Lo que respondió la clase', 'Lo que respondiste'),
          extra: el('div', { class: 'revelar' }, el('div', { class: 'revelar-texto' }, lista), el('div', { class: 'red-marco red-marco--crel' }, red.svg, f1, f2, cap1)),
          clase: 'diapo--red',
        });
        const pasos = [
          ['Una sola frase', () => red.mostrar('dax-fruta')],
          ['Al revés, sin enseñarlo: implicación mutua', () => red.mostrar('fruta-dax')],
          [`Se suma ${CFG.w2}: dos frases combinadas, implicación combinatoria`, () => red.mostrar('zemo-dax', 'zemo-fruta')],
          [`${CFG.w1} no es ${OBJETOS[CFG.obj3].art} ${OBJETOS[CFG.obj3].nombre}`, () => red.mostrar('dax-otro')],
          [`Lo que vale para ${O1.art} ${O1.nombre}…`, () => f1.classList.remove('oculto')],
          [`…ahora vale para ${CFG.w1} y para ${CFG.w2}: transformación de funciones`, () => f2.classList.remove('oculto')],
        ];
        for (const [texto, accion] of pasos) {
          await esperarAvance('→ siguiente');
          cap1.textContent = texto;
          accion();
        }
        diapo({ etiqueta: '¿Qué pasó?', titulo: '2 frases con el símbolo', cuerpo: [`Todo lo que ${t('saben', 'sabes')} de ${O1.art === 'la' ? 'las' : 'los'} ${O1.nombre}${O1.nombre.endsWith('n') ? 'es' : 's'}, ahora vale para ${CFG.w1} y para ${CFG.w2}.`], extra: el('p', { class: 'cifra-grande' }, '2 frases → todo lo que sabían'), clase: 'diapo--cifra' });
        await esperarAvance();
      },
    },
    {
      parte: 'Contraste',
      nombre: 'Ronda de prueba con el otro símbolo',
      fase: 'contraste',
      notas: 'Haz la misma pregunta que antes, con el mismo tono. No digas nada sobre el símbolo nuevo: nunca se entrenó.',
      async ejecutar() {
        diapo({ etiqueta: 'Otro símbolo', titulo: 'Ahora, otro símbolo', cuerpo: [t('Respondan lo que les parezca.', 'Responde lo que te parezca.')], extra: frase(F(`w:${CFG.w3}`, 'cont', `o:${CFG.obj3}`), 'frase--grande') });
        await esperarAvance('→ empezar');
        const w3 = `w:${CFG.w3}`;
        const o3 = `o:${CFG.obj3}`;
        await rondaPrueba({
          etiqueta: 'Otro símbolo',
          fase: 'contraste',
          marcoBase: F(w3, 'cont', o3),
          ensayos: [
            { tipo: 'contraste', ids: F(o3, 'cont', w3), opciones: VF, consistente: 'v' },
            { tipo: 'contraste-funcion', texto: CFG.sonidoCom, opciones: SINO, consistente: 'si' },
          ],
        });
      },
    },
    {
      parte: 'Contraste',
      nombre: 'Los dos símbolos lado a lado',
      notas: 'Dos resultados posibles, los dos sirven. Si eligieron "No se puede saber" con el segundo símbolo: la diferencia es solo la historia con el símbolo; lo único distinto era la clave. Si respondieron "Verdadero" o "Sí" también: generalizaron la función a otro símbolo que ocupa el mismo lugar en la frase; eso también es control contextual. Pregunta: "¿por qué supusieron que significaba lo mismo?".',
      async ejecutar() {
        const columna = (cab, ids, regs, conRed) => {
          const mini = svg('svg', { viewBox: '0 0 360 120', class: 'mini-red', role: 'img', 'aria-label': conRed ? 'Relación en las dos direcciones' : 'Una sola línea gris con un signo de pregunta' });
          const defs = svg('defs');
          for (const [id, clase] of [
            ['m-ens', 'punta--ens'],
            ['m-der', 'punta--der'],
          ]) {
            const mk = svg('marker', { id, viewBox: '0 0 10 10', refX: '9', refY: '5', markerWidth: '8', markerHeight: '8', markerUnits: 'userSpaceOnUse', orient: 'auto' });
            mk.append(svg('path', { d: 'M0 0 L10 5 L0 10 z', class: clase }));
            defs.append(mk);
          }
          mini.append(defs);
          const ancho = (txt) => Math.max(100, txt.length * 15 + 34);
          const caja = (x, texto) => {
            const w = ancho(texto);
            mini.append(svg('rect', { x: x - w / 2, y: 40, width: w, height: 40, rx: 20, class: 'red-crel__pastilla' }));
            const tx = svg('text', { x, y: 66, 'text-anchor': 'middle', class: 'red-crel__palabra' });
            tx.textContent = texto;
            mini.append(tx);
          };
          const izq = ancho(ids[0]) / 2;
          const der = ancho(ids[1]) / 2;
          caja(20 + izq, ids[0]);
          caja(340 - der, ids[1]);
          const x1 = 20 + 2 * izq + 8;
          const x2 = 340 - 2 * der - 8;
          const xm = (x1 + x2) / 2;
          if (conRed) {
            mini.append(svg('path', { d: `M${x1} 50 Q${xm} 12 ${x2} 50`, class: 'rel rel--ens', 'marker-end': 'url(#m-ens)' }));
            mini.append(svg('path', { d: `M${x2} 72 Q${xm} 108 ${x1} 72`, class: 'rel rel--der', 'marker-end': 'url(#m-der)' }));
          } else {
            mini.append(svg('line', { x1, y1: 60, x2, y2: 60, class: 'rel rel--gris' }));
            const q = svg('text', { x: xm, y: 50, 'text-anchor': 'middle', class: 'rel-rotulo rel-rotulo--no' });
            q.textContent = '?';
            mini.append(q);
          }
          return el(
            'section',
            { class: 'columna' },
            el('div', { class: 'columna__titulo' }, cab),
            el('ul', { class: 'columna__resp' }, regs.map((r) => el('li', {}, filaFrase(r), el('strong', { text: textoOpcion(r.eleccion) })))),
            mini,
          );
        };
        const p = registroDe('prueba').filter((r) => r.tipo === 'mutua' || r.tipo === 'funcion');
        const c = registroDe('contraste');
        diapo({
          etiqueta: 'Comparar',
          titulo: 'La misma pregunta, dos símbolos',
          extra: el('div', { class: 'columnas' }, columna(frase(F(`w:${CFG.w1}`, 'crel', `o:${CFG.obj1}`), 'frase--fija'), [CFG.w1, O1.nombre], p, true), columna(frase(F(`w:${CFG.w3}`, 'cont', `o:${CFG.obj3}`), 'frase--fija'), [CFG.w3, OBJETOS[CFG.obj3].nombre], c, false)),
          clase: 'diapo--red',
        });
        await esperarAvance();
      },
    },
    {
      parte: 'Cierre',
      nombre: 'El símbolo es una clave relacional',
      notas: 'Dos ideas. Primera: «es» funciona igual que el símbolo, solo que lo aprendieron hace años, como Nico. Segunda: a ustedes les bastaron seis ensayos porque ya tenían el marco de coordinación; el símbolo solo tuvo que entrar en la misma clase que «es». A Nico le llevó miles de ejemplos.',
      async ejecutar() {
        const l1 = el('p', { class: 'cierre-linea', text: 'Hace cinco minutos, el símbolo no significaba nada.' });
        const l2 = el('p', { class: 'cierre-linea oculto' }, 'Ahora les dice ', el('strong', { text: 'cómo relacionar' }), ' dos cosas que nunca vieron juntas.');
        const l3 = el('div', { class: 'cierre-linea cierre-igual oculto' }, dibujo('s:crel', 'estimulo--medio'), el('span', { class: 'igual', text: '=' }), el('span', { class: 'cierre-es', text: '«es»' }));
        const l4 = el('div', { class: 'cierre-concepto oculto' }, el('p', { class: 'cierre-concepto__rotulo', text: 'Concepto' }), el('p', { class: 'cierre-concepto__nombre' }, el('strong', { text: 'Clave relacional' }), ' (Crel)'), el('p', { class: 'cierre-frase', text: `Un ${CFG.w1} es ${O1.un} ${O1.nombre}.` }));
        diapo({ etiqueta: 'Cierre', titulo: t('El símbolo es una clave relacional', 'El símbolo es una clave relacional'), extra: el('div', { class: 'cierre-lista' }, l1, l2, l3, l4), clase: 'diapo--cierre' });
        await revelar([l2, l3, l4], '→ siguiente');
        await esperarAvance('→ en resumen');
        await cierreTres({
          titulo: 'Lo que acaba de pasar',
          hiciste: t('Aprendieron un símbolo nuevo con ejemplos de verdadero o falso. Después les di solo dos frases con ese símbolo y respondieron preguntas que esas frases no decían. Al final probaron otro símbolo que nunca se enseñó.', 'Aprendiste un símbolo nuevo con ejemplos de verdadero o falso. Después te dimos solo dos frases con ese símbolo y respondiste preguntas que esas frases no decían. Al final probaste otro símbolo que nunca se enseñó.'),
          significa: 'El símbolo aprendido empezó a funcionar como «es»: de cada frase salió la relación al revés (**implicación mutua**), las frases se combinaron (**implicación combinatoria**) y lo que sabías de un objeto pasó a las palabras nuevas (**transformación de funciones**). Una palabra que hace eso es una **clave relacional**. El otro símbolo no tenía esa historia.',
          responde: '¿Cómo aprende una palabra como «es» a cambiar el significado de otras? Con una historia de muchos ejemplos. Después basta una sola frase. Por eso una frase sobre uno mismo puede pesar tanto, como veremos ahora.',
        });
        await esperarAvance();
      },
    },
    {
      parte: 'Cierre',
      nombre: '«Soy un fracaso»',
      notas: '"Lo mismo que hicieron con DAX, lo hace un consultante consigo mismo". Una sola frase, y todo lo que la persona sabe de los fracasos ahora vale para ella. No profundices: se trabaja en la página 5.',
      async ejecutar() {
        const nodos = { yo: { x: 150, y: 140, tipo: 'w', clave: 'yo', r: 44 }, fracaso: { x: 490, y: 140, tipo: 'w', clave: 'fracaso', r: 58 } };
        const red = crearRed({ nodos, alto: 230, etiquetaAria: 'Yo y fracaso se relacionan en las dos direcciones', relaciones: [{ id: 'a', de: 'yo', a: 'fracaso', tipo: 'ens', curva: -20 }, { id: 'b', de: 'fracaso', a: 'yo', tipo: 'der', curva: -20 }] });
        const base = chips(['da vergüenza', 'hay que esconderlo', 'no sirve'], 'funciones--fracaso oculto');
        const copia = chips(['da vergüenza', 'hay que esconderlo', 'no sirve'], 'funciones--yo oculto');
        const titulo = el('p', { class: 'frase-es' }, el('span', { class: 'frase-es__a', text: 'Yo' }), ' ', el('span', { class: 'frase-es__clave' }, dibujo('s:crel', 'estimulo--medio')), ' ', el('span', { class: 'frase-es__b', text: 'fracaso' }));
        diapo({ etiqueta: 'En consulta', titulo: 'La misma clave, en consulta', extra: el('div', { class: 'consulta' }, titulo, el('div', { class: 'red-marco red-marco--crel' }, red.svg, base, copia)), clase: 'diapo--red' });
        await esperarAvance('→ la red');
        red.mostrar('a', 'b');
        await esperarAvance('→ lo que se sabe de un fracaso');
        base.classList.remove('oculto');
        await esperarAvance('→ y ahora vale para el yo');
        copia.classList.remove('oculto');
        await esperarAvance('→ cambiar el símbolo por «es»');
        titulo.replaceChildren(el('strong', { class: 'soy', text: '«Soy un fracaso»' }));
        diapo({ etiqueta: 'En consulta', titulo: '«Soy un fracaso»', cuerpo: ['Todo lo que sabes de un fracaso, ahora vale para ti.'], extra: el('div', { class: 'red-marco red-marco--crel' }, red.svg.cloneNode(true), base, copia) });
        await esperarAvance();
      },
    },
    {
      parte: 'Cierre',
      nombre: 'Adelanto: ¿y si el símbolo significara lo opuesto?',
      fase: 'adelanto',
      notas: 'Un gancho breve hacia el laboratorio 03 (otras claves y otros marcos). La clase responde y marcas la opción que diga la mayoría. No comentes el resultado ni lo expliques aquí.',
      async ejecutar() {
        diapo({
          etiqueta: 'Adelanto · Laboratorio 03',
          titulo: t('Imaginen que les hubiéramos enseñado el símbolo así', 'Imagina que te hubiéramos enseñado el símbolo así'),
          extra: el('div', { class: 'frases-opuestas' }, frase(['p:frío', 's:crel', 'p:caliente']), frase(['p:día', 's:crel', 'p:noche'])),
        });
        await esperarAvance('→ la pregunta');
        const r = await presentarEnsayo({
          etiqueta: 'Adelanto · Laboratorio 03',
          total: 1,
          hecho: 0,
          marco: [frase(F(`w:${CFG.w1}`, 'crel', `o:${CFG.obj1}`), 'frase--fija')],
          pregunta: el('p', { class: 'ensayo-texto-pregunta', text: `¿Un ${CFG.w1} se puede comer?` }),
          opciones: opcionesPrueba(SINO),
        });
        estado.registro.push({ fase: 'adelanto', tipo: 'adelanto', frase: `¿Un ${CFG.w1} se puede comer? (con la otra clave)`, eleccion: r.eleccion, consistente: null, latencia: Math.round(r.latencia) });
        r.boton.classList.add('opcion--elegida');
        await esperar(500);
        diapo({ etiqueta: 'Adelanto · Laboratorio 03', titulo: '¿Y si el símbolo significara lo opuesto?', cuerpo: ['La misma frase, otra clave, otra red. Lo veremos en el laboratorio 03.'] });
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
  const supuestos = () => {
    const w1 = `w:${CFG.w1}`;
    const o1 = `o:${CFG.obj1}`;
    const o3 = `o:${CFG.obj3}`;
    return {
      prueba: [
        { tipo: 'mutua', ids: F(o1, 'crel', w1), eleccion: 'v', consistente: true },
        { tipo: 'combinatoria', ids: F(`w:${CFG.w2}`, 'crel', o1), eleccion: 'v', consistente: true },
        { tipo: 'combinatoria', ids: F(w1, 'crel', o3), eleccion: 'f', consistente: true },
        { tipo: 'funcion', texto: `¿Un ${CFG.w1} se puede comer?`, eleccion: 'si', consistente: true },
      ],
      contraste: [
        { tipo: 'contraste', ids: F(o3, 'cont', `w:${CFG.w3}`), eleccion: 'ns', consistente: false },
        { tipo: 'contraste-funcion', texto: CFG.sonidoCom, eleccion: 'ns', consistente: false },
      ],
    };
  };

  function irA(i) {
    abortarTodo();
    // Al volver a un paso, se olvidan sus respuestas y las de los pasos siguientes.
    const fasesPosteriores = new Set(PASOS.slice(i).map((p) => p.fase).filter(Boolean));
    estado.registro = estado.registro.filter((r) => !fasesPosteriores.has(r.fase));
    const sup = supuestos();
    for (const p of PASOS.slice(0, i)) {
      if (!sup[p.fase] || estado.registro.some((r) => r.fase === p.fase)) continue;
      for (const e of sup[p.fase]) estado.registro.push({ fase: p.fase, tipo: e.tipo, ids: e.ids || null, frase: e.ids ? textoAlt(e.ids) : e.texto, eleccion: e.eleccion, consistente: e.consistente, latencia: 0, supuesto: true });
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
