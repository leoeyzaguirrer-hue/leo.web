// Laboratorio 05 · Claves relacionales y funcionales (espacio ITACA). Un solo motor con dos modos, según data-modo:
//   · "clase" (zona docente, /itaca/docente/lab-05): Leo lo proyecta y lo conduce con el teclado o el control remoto.
//   · "alumno" (página 1 del laboratorio): cada alumno lo repite a su ritmo, con otras palabras (ROSKI, TAMBE, "Mi tía es un huracán").
// Se avanza con el botón "Siguiente", el teclado o el control remoto. Única excepción: en la versión del alumno, la imaginación
// guiada (pasos 7 y 9) avanza sola, frase por frase; en la de clase avanza con cada clic de Leo, para seguir su voz.
// Especificación: docs/itaca/contenido/05-contextos.md, página "1 · El experimento" (16 pasos y notas de desarrollo).
// Base: el motor del lab 03 (public/js/itaca-lab03-experimento.js), que viene del lab 02. Lo nuevo: escala de 1 a 5,
// imaginación guiada a oscuras, frase fija arriba, escenas dibujadas, barras de resultados y la tabla de cuatro casillas.
// Respeta la CSP: sin onclick, sin scripts ni estilos en línea.
// Estilos: src/styles/itaca-lab01.css (estructura común), itaca-lab02.css (frases, columnas) e itaca-lab05.css (lo propio).
// Solo el alumno guarda algo en su navegador (su paso y sus respuestas); el docente no guarda nada.
//
// Teclas: → / espacio / AvPág / Enter avanzar · ← / RePág paso anterior · 1 a 5 elegir · F pantalla completa
//         I índice · N notas · P pausa (alumno) · R reiniciar · Esc cerrar paneles.
(() => {
  'use strict';

  const escena = document.querySelector('[data-lab05]');
  if (!escena) return;

  const ALUMNO = escena.dataset.modo === 'alumno';
  const t = (clase, alumno) => (ALUMNO ? alumno : clase);
  const SVGNS = 'http://www.w3.org/2000/svg';
  const ABORT = Symbol('abort');

  // ---------- Estímulos ----------
  // Clase: KIBO (es un limón), DUFE (lo opuesto de un limón), "Mi jefe es un león" en una reunión y en una fiesta de disfraces.
  // Alumno: ROSKI, TAMBE y "Mi tía es un huracán" en un almuerzo familiar y en una fiesta de disfraces.
  const W = ALUMNO
    ? { coord: 'ROSKI', opu: 'TAMBE', sujeto: 'Mi tía', sujetoMin: 'tu tía', imagen: 'un huracán', lugar1: 'el almuerzo', lugar1Largo: 'En el almuerzo familiar', recuerdo04: ['LEFO', 'GROL'] }
    : { coord: 'KIBO', opu: 'DUFE', sujeto: 'Mi jefe', sujetoMin: 'el jefe', imagen: 'un león', lugar1: 'la reunión', lugar1Largo: 'En la reunión', recuerdo04: ['KESU', 'BRIM'] };
  const METAFORA = `${W.sujeto} es ${W.imagen}.`;
  // Opciones de la parte 3: lo que viaja en el primer lugar (la "fiereza") y lo que viaja en la fiesta (la "melena").
  const ESPERA = ALUMNO
    ? { fiereza: 'Que llegue a toda velocidad y lo revuelva todo', melena: 'Que vaya disfrazada de remolino gris' }
    : { fiereza: 'Que grite y ataque las ideas', melena: 'Que tenga melena' };
  const NOMBRE_ESPERA = ALUMNO ? { fiereza: 'el torbellino', melena: 'el disfraz de remolino' } : { fiereza: 'la fiereza', melena: 'la melena' };

  const ESCALA = [
    { id: '1', texto: 'Nada' },
    { id: '2', texto: 'Poco' },
    { id: '3', texto: 'Algo' },
    { id: '4', texto: 'Bastante' },
    { id: '5', texto: 'Mucho' },
  ];
  const NS = { id: 'ns', texto: 'No se puede saber' };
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
    eye: ['M2 12s3.6-7 10-7 10 7 10 7-3.6 7-10 7S2 12 2 12Z', 'M12 15a3 3 0 1 0 0-6 3 3 0 0 0 0 6Z'],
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
  // Dibujo hecho de piezas: [etiqueta, atributos] (todas las formas en el mismo SVG).
  function dibujo(viewBox, piezas, clase, aria) {
    const s = svg('svg', aria ? { viewBox, class: clase, role: 'img', 'aria-label': aria, focusable: 'false' } : { viewBox, class: clase, 'aria-hidden': 'true', focusable: 'false' });
    for (const [tag, attrs, texto] of piezas) {
      const n = svg(tag, attrs);
      if (texto) n.textContent = texto;
      s.append(n);
    }
    return s;
  }

  // ---------- El limón, la palabra y la frase ----------
  const LIMON = 'M5 22 Q4 18 8 16 Q14 7 26 7 Q38 7 44 16 Q48 18 47 22 Q48 26 44 28 Q38 37 26 37 Q14 37 8 28 Q4 26 5 22 Z';
  function limon(clase = '') {
    return el(
      'span',
      { class: `limon ${clase}`.trim(), 'aria-hidden': 'true' },
      dibujo('0 0 52 44', [
        ['path', { d: LIMON, class: 'limon__piel' }],
        ['path', { d: 'M15 15 Q22 11 30 12', class: 'limon__brillo' }],
        ['path', { d: 'M40 9 Q46 2 50 5 Q46 11 40 9 Z', class: 'limon__hoja' }],
      ]),
    );
  }
  function mitadLimon(clase = '') {
    const gajos = [0, 60, 120, 180, 240, 300].map((a) => ['path', { d: 'M30 30 L30 12', transform: `rotate(${a} 30 30)`, class: 'limon__gajo' }]);
    return el('span', { class: `limon limon--mitad ${clase}`.trim(), 'aria-hidden': 'true' }, dibujo('0 0 60 60', [['circle', { cx: 30, cy: 30, r: 24, class: 'limon__piel' }], ['circle', { cx: 30, cy: 30, r: 19, class: 'limon__pulpa' }], ...gajos]));
  }
  const palabra = (txt, clase = '') => el('span', { class: `pal5 ${clase}`.trim(), text: txt });
  // "Un KIBO es un limón" con la palabra en pastilla y el limón dibujado.
  function fraseLimon(clase = '', palabraId = 'coord') {
    const w = palabraId === 'coord' ? W.coord : W.opu;
    const rel = palabraId === 'coord' ? 'es un' : 'es lo opuesto de un';
    return el('p', { class: `frase5 ${clase}`.trim(), 'aria-label': `Un ${w} ${rel} limón.` }, 'Un ', palabra(w), ` ${rel} `, el('span', { class: 'frase5__limon' }, 'limón', limon('limon--chico')), '.');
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
    el('p', { class: 'esc-titulo' }, emblema, el('span', { class: 'esc-titulo__texto' }, el('span', { class: 'esc-lab', text: 'Laboratorio 05 de 09' }), el('span', { class: 'esc-nombre', text: 'Claves relacionales y funcionales' }))),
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
  function diapo({ etiqueta, titulo, cuerpo = [], extra = null, clase = '', arriba = null }) {
    const n = el(
      'div',
      { class: `diapo ${clase}` },
      arriba,
      etiqueta && el('p', { class: 'diapo-etiqueta', text: etiqueta }),
      titulo && el('h2', { class: 'diapo-titulo', text: titulo }),
      cuerpo.map((c) => (typeof c === 'string' ? rt(c) : c)),
      extra,
    );
    mostrar(n);
    return n;
  }
  // La frase que queda fija arriba (pasos 5 a 8).
  const fija = () => el('div', { class: 'fija5' }, fraseLimon('frase5--fija'));

  // ---------- Esperas que se pueden cancelar (al saltar de paso) ----------
  const pendientes = new Set();
  const temporizadores = new Set();
  let avance = null;
  let ultimoAvance = 0;
  let manejadorTecla = null;
  let actual = 0;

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
    oscuridad(false);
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

  // ---------- Preguntas: opciones de texto o escala de 1 a 5 ----------
  // Muestra una pregunta y espera la elección. Las opciones entran todas igual (itaca-vivo.css): no dan pistas.
  // arriba: lo que queda fijo encima (la frase) · escena: el dibujo o el contexto · Devuelve { eleccion, latencia, caja, boton }.
  function presentarPregunta({ etiqueta, arriba = null, escena: dibujoEscena = null, pregunta, opciones, escala = false, pistaTexto }) {
    return cancelable((listo) => {
      const botones = opciones.map((o, i) => {
        const contenido = escala
          ? [el('span', { class: 'escala5__n', text: o.id }), el('span', { class: 'escala5__txt', text: o.texto })]
          : [el('span', { text: o.texto }), el('span', { class: 'opcion-tecla', text: String(i + 1) })];
        const b = el('button', { type: 'button', class: escala ? 'opcion escala5__op' : 'opcion opcion--texto', 'aria-keyshortcuts': String(i + 1) }, contenido);
        b.addEventListener('click', () => elegir(i));
        return b;
      });
      const caja = el(
        'div',
        { class: `ensayo ensayo5${escala ? ' ensayo5--escala' : ''}` },
        arriba,
        el('p', { class: 'diapo-etiqueta', text: etiqueta }),
        dibujoEscena ? el('div', { class: 'ensayo5__escena' }, dibujoEscena) : null,
        typeof pregunta === 'string' ? el('p', { class: 'ensayo5__pregunta', text: pregunta }) : pregunta,
        el('div', { class: escala ? 'opciones escala5' : 'opciones opciones--texto' }, botones),
      );
      mostrar(caja);
      pista.textContent = pistaTexto || (escala ? t('La clase dice un número: 1 a 5', 'Elige de 1 a 5') : t('La clase elige: 1, 2 o 3', 'Elige tu respuesta'));
      const inicio = performance.now();
      let respondido = false;
      function elegir(i) {
        if (respondido) return;
        respondido = true;
        manejadorTecla = null;
        botones.forEach((b) => (b.disabled = true));
        botones[i].classList.add('opcion--elegida');
        pista.textContent = '';
        listo({ eleccion: opciones[i].id, texto: opciones[i].texto, latencia: performance.now() - inicio, caja, boton: botones[i] });
      }
      manejadorTecla = (e) => {
        const i = Number(e.key) - 1;
        if (e.key.length === 1 && i >= 0 && i < botones.length) {
          e.preventDefault();
          elegir(i);
          return true;
        }
        return false;
      };
    });
  }
  // Pregunta + registro. dato: { fase, pregunta, contexto, relacion }.
  async function preguntar(dato, opcionesPresentar) {
    const r = await presentarPregunta(opcionesPresentar);
    estado.registro.push({ ...dato, respuesta: r.eleccion, texto: r.texto, latencia: Math.round(r.latencia) });
    return r;
  }
  const textoBoca = () => t('¿Cuánta agua se les hizo la boca? (como cuando algo ácido está por tocar la lengua)', '¿Cuánta agua se te hizo la boca? (como cuando algo ácido está por tocar la lengua)');
  async function escalaBoca(fase, contexto, relacion, extra = {}) {
    const r = await preguntar(
      { fase, pregunta: 'boca', contexto, relacion },
      { etiqueta: extra.etiqueta || 'Salivación', arriba: extra.arriba || null, escena: extra.escena || null, pregunta: textoBoca(), opciones: ESCALA, escala: true },
    );
    await esperar(550);
    return Number(r.eleccion);
  }
  const dato = (fase, pregunta) => estado.registro.find((r) => r.fase === fase && r.pregunta === pregunta);
  const valor = (fase, pregunta) => Number(dato(fase, pregunta)?.respuesta) || 0;

  // ---------- La imaginación guiada (pasos 7 y 9) ----------
  // Pantalla oscura y texto frase por frase. Clase: una frase por clic de Leo (sigue su voz). Alumno: una cada 4,5 s, sin botones.
  // Un lector de pantalla recibe el texto completo de una vez.
  function oscuridad(si) {
    escena.classList.toggle('esc--imaginar', si);
  }
  async function imaginacion({ frases, etiqueta, arriba = null }) {
    oscuridad(true);
    const lista = frases.map((f) => el('li', { class: 'oculto', 'aria-hidden': 'true', text: f }));
    const abrir = el('p', { class: 'imaginar__abrir oculto', 'aria-hidden': 'true' }, ico('eye'), t('Abran los ojos', 'Abre los ojos'));
    const cerrar = ALUMNO ? el('p', { class: 'imaginar__cerrar oculto', 'aria-hidden': 'true', text: 'Ahora cierra los ojos unos segundos y quédate con eso.' }) : null;
    mostrar(
      el(
        'div',
        { class: 'diapo imaginar' },
        arriba,
        el('p', { class: 'diapo-etiqueta', text: etiqueta }),
        el('p', { class: 'sr-only', text: `Texto para imaginar: ${frases.join(' ')}` }),
        el('ol', { class: 'imaginar__frases' }, lista),
        cerrar,
        abrir,
      ),
    );
    if (ALUMNO) {
      await esperar(1200);
      for (const li of lista) {
        li.classList.remove('oculto');
        await esperar(4500);
      }
      cerrar.classList.remove('oculto');
      await esperar(7000);
    } else {
      for (const li of lista) {
        await esperarAvance('→ siguiente frase (al ritmo de tu voz)', 'Siguiente frase');
        li.classList.remove('oculto');
      }
      pista.textContent = 'Pausa de 3 segundos…';
      await esperar(3000);
    }
    lista.forEach((li) => li.classList.add('imaginar__frase--apagada'));
    abrir.classList.remove('oculto');
    abrir.removeAttribute('aria-hidden');
    await esperarAvance('→ responder', t('Escala', 'Responder'));
    oscuridad(false);
  }
  const FRASES_KIBO = ALUMNO
    ? [`Tienes un ${W.coord} en la mano.`, 'Lo sientes frío.', 'Lo cortas por la mitad con un cuchillo, y una gota te salta al dedo.', `Hueles el ${W.coord}.`, 'Te acercas la mitad a la boca…', '… y lo muerdes.', 'El jugo te llena la boca.']
    : ['Cierren los ojos.', `Tienen un ${W.coord} en la mano.`, 'Lo sienten frío.', 'Lo cortan por la mitad con un cuchillo, y una gota les salta al dedo.', `Huelen el ${W.coord}.`, 'Se acercan la mitad a la boca…', '… y lo muerden.', 'El jugo les llena la boca.'];
  const FRASES_DUFE = ALUMNO
    ? [`Tienes un ${W.opu} en la mano.`, 'Lo cortas por la mitad.', 'Te acercas la mitad a la boca…', '… y lo muerdes.']
    : ['Cierren los ojos.', `Tienen un ${W.opu} en la mano.`, 'Lo cortan por la mitad.', 'Se acercan la mitad a la boca…', '… y lo muerden.'];

  // ---------- Dibujos de las escenas ----------
  // La lista del supermercado (paso 5): una hoja con tres cosas; la palabra se anota donde dijo la clase.
  function listaSuper() {
    const items = ['pan', 'leche', 'arroz'].map((x) => el('li', { class: 'super__item', text: x }));
    const ul = el('ul', { class: 'super__lista' }, items);
    const nodo = el('div', { class: 'super', role: 'img', 'aria-label': 'Lista del supermercado: pan, leche, arroz' }, el('p', { class: 'super__titulo', text: 'Supermercado' }), ul);
    return {
      nodo,
      anotar(donde) {
        const nuevo = el('li', { class: 'super__item super__item--nuevo' }, palabra(W.coord, 'pal5--chica'));
        if (donde === 'antes') ul.insertBefore(nuevo, items[2]);
        else ul.append(nuevo);
        nodo.setAttribute('aria-label', `Lista del supermercado con ${W.coord} anotado ${donde === 'antes' ? 'antes del arroz' : 'al final'}`);
        nuevo.addEventListener('animationend', () => nuevo.classList.remove('super__item--nuevo'), { once: true });
      },
    };
  }
  // ¿Cómo es un KIBO? (paso 6): una silueta sin dibujar que toma el color y la forma que dijo la clase.
  function silueta() {
    const forma = svg('path', { d: 'M10 40 A30 30 0 1 1 70 40 A30 30 0 1 1 10 40 Z', class: 'sil__forma' });
    const s = svg('svg', { viewBox: '0 0 80 80', class: 'sil__svg', 'aria-hidden': 'true', focusable: 'false' });
    s.append(forma);
    const nodo = el('div', { class: 'sil', role: 'img', 'aria-label': `Un ${W.coord} todavía sin dibujar` }, s, palabra(W.coord, 'sil__nombre'));
    const FORMAS = {
      ovalada: 'M6 40 Q5 33 11 30 Q20 15 40 15 Q60 15 69 30 Q75 33 74 40 Q75 47 69 50 Q60 65 40 65 Q20 65 11 50 Q5 47 6 40 Z',
      cuadrada: 'M14 14 H66 Q70 14 70 18 V62 Q70 66 66 66 H14 Q10 66 10 62 V18 Q10 14 14 14 Z',
    };
    return {
      nodo,
      color(id) {
        if (id !== 'ns') forma.classList.add(`sil__forma--${id}`);
      },
      forma(id) {
        if (FORMAS[id]) forma.setAttribute('d', FORMAS[id]);
      },
    };
  }
  // Escenas de la parte 3: la sala de reuniones (o la mesa del almuerzo) y la fiesta de disfraces. Sin personas.
  function escenaLugar(cual) {
    let piezas;
    if (cual === 'fiesta') {
      const banderines = [];
      for (let i = 0; i < 9; i++) {
        const x = 18 + i * 34;
        const y = 16 + Math.round(10 * Math.sin((i / 8) * Math.PI));
        banderines.push(['path', { d: `M${x} ${y} L${x + 26} ${y + 1} L${x + 13} ${y + 22} Z`, class: `fiesta__bandera fiesta__bandera--${i % 3}` }]);
      }
      piezas = [
        ['rect', { x: 0, y: 0, width: 320, height: 200, rx: 14, class: 'lugar__fondo lugar__fondo--fiesta' }],
        ['path', { d: 'M10 16 Q160 46 310 16', class: 'fiesta__cuerda' }],
        ...banderines,
        ['ellipse', { cx: 52, cy: 92, rx: 17, ry: 21, class: 'fiesta__globo fiesta__globo--a' }],
        ['path', { d: 'M52 113 Q48 130 54 150', class: 'fiesta__hilo' }],
        ['ellipse', { cx: 82, cy: 104, rx: 15, ry: 19, class: 'fiesta__globo fiesta__globo--b' }],
        ['path', { d: 'M82 123 Q86 140 80 158', class: 'fiesta__hilo' }],
        ['ellipse', { cx: 274, cy: 96, rx: 17, ry: 21, class: 'fiesta__globo fiesta__globo--b' }],
        ['path', { d: 'M274 117 Q270 134 276 152', class: 'fiesta__hilo' }],
        ['path', { d: 'M150 80 v-26 l18 -5 v26', class: 'fiesta__nota' }],
        ['circle', { cx: 145, cy: 80, r: 6, class: 'fiesta__nota-cabeza' }],
        ['circle', { cx: 163, cy: 75, r: 6, class: 'fiesta__nota-cabeza' }],
        ['path', { d: 'M206 70 v-22', class: 'fiesta__nota' }],
        ['circle', { cx: 201, cy: 70, r: 6, class: 'fiesta__nota-cabeza' }],
        ['circle', { cx: 120, cy: 132, r: 3, class: 'fiesta__confeti fiesta__confeti--a' }],
        ['rect', { x: 186, y: 120, width: 6, height: 6, transform: 'rotate(30 189 123)', class: 'fiesta__confeti fiesta__confeti--b' }],
        ['circle', { cx: 230, cy: 146, r: 3, class: 'fiesta__confeti fiesta__confeti--c' }],
        ['rect', { x: 140, y: 150, width: 6, height: 6, transform: 'rotate(-20 143 153)', class: 'fiesta__confeti fiesta__confeti--a' }],
        ['rect', { x: 0, y: 172, width: 320, height: 28, class: 'lugar__suelo' }],
      ];
      return dibujo('0 0 320 200', piezas, 'lugar lugar--fiesta', 'Una fiesta de disfraces: banderines, globos, música y confeti');
    }
    if (ALUMNO) {
      piezas = [
        ['rect', { x: 0, y: 0, width: 320, height: 200, rx: 14, class: 'lugar__fondo' }],
        ['rect', { x: 210, y: 22, width: 80, height: 62, rx: 6, class: 'almuerzo__ventana' }],
        ['path', { d: 'M250 22 V84 M210 53 H290', class: 'almuerzo__marco' }],
        ['rect', { x: 40, y: 120, width: 240, height: 12, rx: 4, class: 'lugar__mesa' }],
        ['path', { d: 'M40 132 L60 172 M280 132 L260 172', class: 'lugar__pata' }],
        ['path', { d: 'M40 120 L70 150 H250 L280 120', class: 'almuerzo__mantel' }],
        ['ellipse', { cx: 92, cy: 117, rx: 24, ry: 5, class: 'almuerzo__plato' }],
        ['ellipse', { cx: 228, cy: 117, rx: 24, ry: 5, class: 'almuerzo__plato' }],
        ['path', { d: 'M138 116 V92 H182 V116 Z', class: 'almuerzo__olla' }],
        ['path', { d: 'M132 92 H188', class: 'almuerzo__tapa' }],
        ['path', { d: 'M150 82 q-6 -10 0 -20 M160 80 q6 -10 0 -22 M170 82 q-6 -10 0 -20', class: 'almuerzo__vapor' }],
        ['rect', { x: 0, y: 172, width: 320, height: 28, class: 'lugar__suelo' }],
      ];
      return dibujo('0 0 320 200', piezas, 'lugar lugar--almuerzo', 'Una mesa puesta para el almuerzo familiar: platos, una olla humeante y una ventana');
    }
    piezas = [
      ['rect', { x: 0, y: 0, width: 320, height: 200, rx: 14, class: 'lugar__fondo' }],
      ['rect', { x: 96, y: 18, width: 128, height: 78, rx: 6, class: 'reunion__pantalla' }],
      ['path', { d: 'M108 84 H212', class: 'reunion__eje' }],
      ['rect', { x: 116, y: 36, width: 16, height: 48, class: 'reunion__barra' }],
      ['rect', { x: 142, y: 50, width: 16, height: 34, class: 'reunion__barra' }],
      ['rect', { x: 168, y: 62, width: 16, height: 22, class: 'reunion__barra' }],
      ['rect', { x: 194, y: 72, width: 16, height: 12, class: 'reunion__barra' }],
      ['path', { d: 'M118 34 L200 66', class: 'reunion__flecha' }],
      ['path', { d: 'M60 132 L90 112 H230 L260 132 Z', class: 'lugar__mesa' }],
      ['path', { d: 'M70 132 V170 M250 132 V170', class: 'lugar__pata' }],
      ['rect', { x: 34, y: 120, width: 22, height: 34, rx: 6, class: 'reunion__silla' }],
      ['rect', { x: 264, y: 120, width: 22, height: 34, rx: 6, class: 'reunion__silla' }],
      ['rect', { x: 124, y: 98, width: 24, height: 8, rx: 2, class: 'reunion__papel' }],
      ['rect', { x: 172, y: 98, width: 24, height: 8, rx: 2, class: 'reunion__papel' }],
      ['rect', { x: 0, y: 172, width: 320, height: 28, class: 'lugar__suelo' }],
    ];
    return dibujo('0 0 320 200', piezas, 'lugar lugar--reunion', 'Una sala de reuniones: una pantalla con números en rojo que bajan, una mesa y sillas vacías');
  }
  // Globo de diálogo con la frase en negrita.
  const globo = (antes) => el('p', { class: 'globo5' }, `${antes} `, el('strong', { text: METAFORA }));
  const DICHO = {
    lugar1: ALUMNO ? 'Cuidado en el almuerzo de hoy.' : 'Cuidado en la reunión de hoy.',
    fiesta: 'Vas a reconocerlo enseguida.',
  };
  if (ALUMNO) DICHO.fiesta = 'Vas a reconocerla enseguida.';
  const preguntaEspera = t('¿Qué esperas del jefe?', '¿Qué esperas de tu tía?');

  // ---------- Barras de resultados ----------
  // filas: [{ rotulo, valor (1 a 5), pie? }]. Las barras crecen todas a la vez, después de responder.
  function barras(filas, clase = '') {
    return el(
      'div',
      { class: `barras5 ${clase}`.trim(), role: 'img', 'aria-label': filas.map((f) => `${f.rotulo}: ${f.valor} de 5`).join('. ') },
      filas.map((f, i) =>
        el(
          'div',
          { class: `barra5 barra5--${i}` },
          el('div', { class: 'barra5__pista' }, el('div', { class: `barra5__relleno barra5__relleno--v${f.valor || 0}` }, el('span', { class: 'barra5__n', text: f.valor ? String(f.valor) : '–' }))),
          el('p', { class: 'barra5__rotulo', text: f.rotulo }),
          f.pie ? el('p', { class: 'barra5__pie', text: f.pie }) : null,
        ),
      ),
    );
  }
  const concepto = (rotulo, nombre, frase) =>
    el('div', { class: 'cierre-concepto concepto5 oculto' }, el('p', { class: 'cierre-concepto__rotulo', text: rotulo }), el('p', { class: 'cierre-concepto__nombre', text: nombre }), el('p', { class: 'cierre-frase', text: frase }));

  // ---------- Versión del alumno: guardado, bienvenida, pausa y resumen ----------
  const CLAVE_GUARDADO = 'itaca-lab05-alumno-v1';
  const CAMPOS = ['fase', 'pregunta', 'contexto', 'relacion', 'respuesta', 'texto', 'latencia'];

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
      const valido = g.registro.every((r) => r && ['fase', 'pregunta', 'contexto', 'relacion', 'respuesta', 'texto'].every((c) => texto(r[c])) && Number.isFinite(r.latencia));
      return valido ? g : null;
    } catch (e) {
      return null;
    }
  }

  async function bienvenida() {
    const guardado = leerGuardado();
    const chipsB = ['Necesitas un minuto de silencio', 'Tus respuestas se guardan solo en tu navegador'].map((txt) => el('span', { class: 'il-chip il-chip--open', text: txt }));
    const pasos = [
      ['Lees', 'Una sola frase, y haces tres cosas distintas con ella.'],
      ['Imaginas', 'En un momento la pantalla se oscurece: lee despacio y, al final, cierra los ojos.'],
      ['Respondes', 'Después de cada tarea dices de 1 a 5 cuánto se te hizo agua la boca. No hay respuestas buenas o malas.'],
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
      etiqueta: 'Laboratorio 05 de 09',
      titulo: 'Claves relacionales y funcionales',
      cuerpo: ['Ya lo viste en clase. Ahora lo haces tú, a tu ritmo y con **otras palabras**.'],
      extra: el('div', { class: 'bienvenida' }, fraseLimon('frase5--media'), el('div', { class: 'bienvenida__chips' }, chipsB), el('ol', { class: 'bienvenida__pasos' }, pasos), acciones.length ? el('div', { class: 'bienvenida__acciones' }, acciones) : null),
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
    const fila = (txt, resp) => el('li', { class: 'resumen-fila' }, el('span', { class: 'frase-texto', text: txt }), el('span', { class: 'resumen-fila__tag', text: resp }));
    const boca = (fase) => {
      const v = valor(fase, 'boca');
      return v ? `${v} · ${ESCALA[v - 1].texto}` : '—';
    };
    const texto = (fase, pregunta) => dato(fase, pregunta)?.texto || '—';
    const otraVez = el('button', { type: 'button', class: 'il-btn il-btn--secondary', text: 'Repetir el experimento' });
    otraVez.addEventListener('click', () => reiniciar());
    const seguir = el('a', { class: 'il-btn il-btn--primary', href: URL_SIGUIENTE }, 'Seguir con el laboratorio', ico('arrow'));
    diapo({
      etiqueta: 'Fin',
      titulo: 'Así respondiste',
      cuerpo: ['Con la misma frase y en contextos distintos, esto fue lo que hiciste:'],
      extra: [
        el('p', { class: 'diapo-texto resumen-titulo', text: `«Un ${W.coord} es un limón»: agua en la boca` }),
        el('ul', { class: 'resumen-lista resumen-lista--dos' }, fila('Al anotarlo en la lista', boca('lista')), fila('Al describirlo', boca('describir')), fila('Al imaginar que lo muerdes', boca('imaginar'))),
        el('p', { class: 'diapo-texto resumen-titulo', text: `«Un ${W.opu} es lo opuesto de un limón», al imaginar` }),
        el('ul', { class: 'resumen-lista resumen-lista--dos' }, fila('¿A qué sabía?', texto('opuesto', 'sabor')), fila('Agua en la boca', boca('opuesto'))),
        el('p', { class: 'diapo-texto resumen-titulo', text: `«${METAFORA}»` }),
        el('ul', { class: 'resumen-lista resumen-lista--dos' }, fila(W.lugar1Largo, texto('lugar1', 'espera')), fila('En la fiesta de disfraces', texto('fiesta', 'espera'))),
        el('p', { class: 'resumen-nota', text: 'No hay respuestas buenas o malas. La frase no cambió: cambió lo que hiciste con ella. En la página «Qué acaba de pasar» lo vemos con calma.' }),
        el('p', { class: 'fin-acciones' }, seguir, otraVez),
      ],
      clase: 'diapo--red',
    });
  }

  // ---------- Los pasos ----------
  const PARTES = { inicio: 'Inicio', p1: 'Una relación, tres contextos', p2: 'Mismo contexto, otra relación', p3: 'La misma frase en dos lugares', cierre: 'Cierre' };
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
      parte: PARTES.inicio,
      nombre: 'Portada',
      notas: 'Une los tres labs anteriores en una línea: "En el lab 03 vimos qué relación se deriva. En el 04, cómo viaja una función. Hoy: qué función viaja".',
      async ejecutar() {
        if (ALUMNO) return bienvenida();
        diapo({
          etiqueta: 'Laboratorio 05',
          titulo: 'Claves relacionales y funcionales',
          cuerpo: ['Una sola frase. Vamos a ver cuántas cosas distintas puede hacer.'],
          extra: el('div', { class: 'portada5' }, fraseLimon('frase5--portada')),
          clase: 'diapo--portada',
        });
        await esperarAvance('→ empezar', 'Empezar');
      },
    },
    {
      parte: PARTES.inicio,
      nombre: '¿«Limón» en una receta y en tu boca?',
      notas: 'Deja que respondan. Casi todos dicen que no. Pregunta: "Pero la palabra es la misma, ¿qué cambió?". No expliques.',
      async ejecutar() {
        const receta = el('div', { class: 'tarjeta5 tarjeta5--receta' }, el('p', { class: 'tarjeta5__rotulo', text: 'En una receta' }), el('ul', { class: 'receta5' }, el('li', { text: 'Limonada' }), el('li', { text: '2 limones' }), el('li', { text: '1 litro de agua' }), el('li', { text: 'azúcar a gusto' })));
        const boca = el('div', { class: 'tarjeta5 tarjeta5--boca' }, el('p', { class: 'tarjeta5__rotulo', text: t('En tu boca', 'En tu boca') }), mitadLimon('limon--grande'));
        const despues = ALUMNO ? el('p', { class: 'cartel5 oculto', text: 'La palabra es la misma. ¿Qué cambió?' }) : null;
        diapo({
          etiqueta: t('Pregunta a la clase', 'Antes de seguir, piénsalo'),
          titulo: '¿Te pasa lo mismo al leer «limón» en una receta que al imaginarlo en tu boca?',
          extra: [el('div', { class: 'par5' }, receta, boca), despues],
          clase: 'diapo--pregunta diapo--ancha5',
        });
        if (despues) {
          await esperarAvance('→ seguir');
          despues.classList.remove('oculto');
        }
        await esperarAvance();
      },
    },
    {
      parte: PARTES.inicio,
      nombre: '¿Viaja todo?',
      notas: 'Esta es la pregunta del laboratorio. A la izquierda, lo que pasó en el lab 04; a la derecha, el adelanto con el que cerró.',
      async ejecutar() {
        const [a, b] = W.recuerdo04;
        const pregunta = el('p', { class: 'cierre-linea pregunta5 oculto' }, 'Si una relación hace viajar las funciones, ', el('strong', { text: '¿por qué no viaja todo?' }));
        diapo({
          etiqueta: 'Lo que vimos en el laboratorio 04',
          titulo: '¿Viaja todo?',
          extra: [
            el(
              'div',
              { class: 'par5 par5--recuerdos' },
              el('div', { class: 'tarjeta5 recuerdo5' }, el('p', { class: 'tarjeta5__rotulo', text: 'Viajó' }), el('p', { class: 'recuerdo5__texto' }, palabra(a, 'pal5--chica'), ' es igual a ', palabra(b, 'pal5--chica'), ', y molestó como ', palabra(b, 'pal5--chica'), '.')),
              el('div', { class: 'tarjeta5 recuerdo5' }, el('p', { class: 'tarjeta5__rotulo', text: '¿Viaja?' }), el('p', { class: 'recuerdo5__texto' }, 'Mi jefe es un león. ', el('strong', { text: '¿Tiene melena?' }))),
            ),
            pregunta,
          ],
          clase: 'diapo--ancha5',
        });
        await esperarAvance('→ la pregunta del laboratorio');
        pregunta.classList.remove('oculto');
        await esperarAvance();
      },
    },
    {
      parte: PARTES.p1,
      nombre: `"Un ${W.coord} es un limón"`,
      notas: 'Léela una vez. Di: "Esta frase no va a cambiar. Fíjense en qué cambia".',
      async ejecutar() {
        diapo({
          etiqueta: 'Una relación, tres contextos',
          extra: [
            fraseLimon('frase5--grande frase5--entra'),
            rt(`**${W.coord}** es una palabra inventada: no significa nada, salvo lo que dice esta frase.`),
            rt(t('Van a usar esta frase en **tres situaciones distintas**. La frase no cambia: **fíjense en qué cambia** en lo que les pasa.', 'Vas a usar esta frase en **tres situaciones distintas**. La frase no cambia: **fíjate en qué cambia** en lo que te pasa.')),
          ],
          clase: 'diapo--frase5',
        });
        await esperarAvance();
      },
    },
    {
      parte: PARTES.p1,
      nombre: 'Contexto 1: la lista del supermercado',
      fase: 'lista',
      notas: 'Tono neutro y rápido, como quien hace una lista de verdad. La primera pregunta es solo para que la clase haga la tarea; después, la escala.',
      async ejecutar() {
        const lista = listaSuper();
        const r = await preguntar(
          { fase: 'lista', pregunta: 'orden', contexto: 'lista', relacion: 'coordinacion' },
          {
            etiqueta: 'Contexto 1 · La lista del supermercado',
            arriba: fija(),
            escena: lista.nodo,
            pregunta: rt(t(`Agreguen **${W.coord}** a la lista. ¿Lo anotarían antes o después del arroz? (No importa el orden: es solo para que usen la palabra.)`, `Agrega **${W.coord}** a la lista. ¿Lo anotarías antes o después del arroz? (No importa el orden: es solo para que uses la palabra.)`), 'p', 'ensayo5__pregunta'),
            opciones: [
              { id: 'antes', texto: 'Antes' },
              { id: 'despues', texto: 'Después' },
              { id: 'igual', texto: 'Da igual' },
            ],
          },
        );
        lista.anotar(r.eleccion === 'antes' ? 'antes' : 'despues');
        await esperar(1300);
        await escalaBoca('lista', 'lista', 'coordinacion', { etiqueta: 'Contexto 1 · La lista del supermercado', arriba: fija(), escena: lista.nodo });
      },
    },
    {
      parte: PARTES.p1,
      nombre: `Contexto 2: ¿cómo es un ${W.coord}?`,
      fase: 'describir',
      notas: 'La clase responde "amarillo" y "ovalada" sin dudar: funciones visuales que viajaron por la relación. Pero casi nadie saliva.',
      async ejecutar() {
        const sil = silueta();
        const etiqueta = `Contexto 2 · ¿Cómo es un ${W.coord}?`;
        const c = await preguntar(
          { fase: 'describir', pregunta: 'color', contexto: 'descripcion', relacion: 'coordinacion' },
          { etiqueta, arriba: fija(), escena: sil.nodo, pregunta: `¿De qué color es un ${W.coord}?`, opciones: [{ id: 'amarillo', texto: 'Amarillo o verde' }, { id: 'rojo', texto: 'Rojo' }, NS] },
        );
        sil.color(c.eleccion);
        await esperar(1000);
        const f = await preguntar(
          { fase: 'describir', pregunta: 'forma', contexto: 'descripcion', relacion: 'coordinacion' },
          { etiqueta, arriba: fija(), escena: sil.nodo, pregunta: '¿Qué forma tiene?', opciones: [{ id: 'ovalada', texto: 'Ovalada' }, { id: 'cuadrada', texto: 'Cuadrada' }, NS] },
        );
        sil.forma(f.eleccion);
        await esperar(1100);
        await escalaBoca('describir', 'descripcion', 'coordinacion', { etiqueta, arriba: fija(), escena: sil.nodo });
      },
    },
    {
      parte: PARTES.p1,
      nombre: 'Contexto 3: imaginen que lo muerden',
      fase: 'imaginar',
      notas: 'Lee sin apuro, con voz tranquila: cada clic muestra la frase siguiente, para que la pantalla siga tu voz. Es el único paso en el que el ritmo importa. Al final hay 3 segundos de pausa y aparece "Abran los ojos". Si alguien se ríe, mejor: suele ser porque lo sintió.',
      async ejecutar() {
        const etiqueta = t('Contexto 3 · Imaginen que lo muerden', 'Contexto 3 · Imagina que lo muerdes');
        if (ALUMNO) {
          diapo({ etiqueta, arriba: fija(), titulo: 'Ahora, a imaginar', cuerpo: ['La pantalla se va a oscurecer y el texto aparecerá frase por frase. **Léelo despacio.** Al final, cierra los ojos unos segundos.'], clase: 'diapo--aviso5' });
          await esperarAvance('→ cuando estés listo', 'Estoy listo');
        }
        await imaginacion({ frases: FRASES_KIBO, etiqueta, arriba: fija() });
        await escalaBoca('imaginar', 'imaginar', 'coordinacion', { etiqueta, arriba: fija() });
      },
    },
    {
      parte: PARTES.p1,
      nombre: 'Resultados: la misma frase, tres respuestas',
      notas: 'Patrón esperado: lista ≈ cómo es < imaginar. Cada clic agrega una línea y al final el nombre: clave funcional (Cfunc).',
      async ejecutar() {
        const lineas = [
          rt('La frase fue **la misma** las tres veces.'),
          rt('En la lista, viajó casi nada. Al describirlo, viajaron el color y la forma. Al imaginarlo, viajó el sabor, **y llegó al cuerpo**.'),
          rt(t('Lo que cambió fue el **contexto**: lo que se les pidió hacer con la frase.', 'Lo que cambió fue el **contexto**: lo que se te pidió hacer con la frase.')),
        ].map((n) => {
          n.classList.add('oculto', 'linea5');
          return n;
        });
        const nombre = concepto('Clave funcional (Cfunc)', 'Cfunc', 'Lo que selecciona qué función viaja por una relación.');
        const cifra = el('p', { class: 'cifra-grande cifra5 oculto', text: '1 relación · 3 contextos · 3 respuestas distintas' });
        diapo({
          etiqueta: 'Resultados',
          titulo: 'La misma frase, tres respuestas',
          arriba: fija(),
          extra: el(
            'div',
            { class: 'res5' },
            el('div', { class: 'res5__barras' }, el('p', { class: 'res3__rotulo', text: t('Agua en la boca · lo que marcó la clase', 'Agua en la boca · lo que marcaste') }), barras([{ rotulo: 'Lista', valor: valor('lista', 'boca') }, { rotulo: 'Cómo es', valor: valor('describir', 'boca') }, { rotulo: 'Imaginar', valor: valor('imaginar', 'boca') }])),
            el('div', { class: 'res5__texto' }, lineas, nombre, cifra),
          ),
          clase: 'diapo--res5',
        });
        await revelar([...lineas, nombre], '→ seguir');
        await esperarAvance('→ seguir');
        cifra.classList.remove('oculto');
        await esperarAvance();
      },
    },
    {
      parte: PARTES.p2,
      nombre: `"Un ${W.opu} es lo opuesto de un limón"`,
      fase: 'opuesto',
      notas: 'Mismo tono, misma tarea. Lo único que cambió es la relación. La imaginación es más breve (unos 15 segundos): un clic por frase.',
      async ejecutar() {
        const etiqueta = 'Mismo contexto, otra relación';
        const arriba = () => el('div', { class: 'fija5' }, fraseLimon('frase5--fija', 'opu'));
        diapo({ etiqueta, titulo: 'Ahora otra palabra', extra: fraseLimon('frase5--grande frase5--entra', 'opu'), clase: 'diapo--frase5' });
        await esperarAvance('→ imaginar', t('Imaginar', 'Imaginar'));
        await imaginacion({ frases: FRASES_DUFE, etiqueta: t('Imaginen que lo muerden', 'Imagina que lo muerdes'), arriba: arriba() });
        await preguntar(
          { fase: 'opuesto', pregunta: 'sabor', contexto: 'imaginar', relacion: 'oposicion' },
          { etiqueta, arriba: arriba(), pregunta: '¿A qué sabía?', opciones: [...barajar([{ id: 'acido', texto: 'Ácido' }, { id: 'dulce', texto: 'Dulce o suave' }]), NS] },
        );
        await esperar(550);
        await escalaBoca('opuesto', 'imaginar', 'oposicion', { etiqueta, arriba: arriba() });
      },
    },
    {
      parte: PARTES.p2,
      nombre: 'Resultados: cambió la red',
      notas: 'Si la clase eligió "no se puede saber" para el sabor, también sirve: "lo opuesto de ácido" no es tan claro como "lo opuesto de caliente". La oposición funciona mejor en dimensiones con dos polos claros.',
      async ejecutar() {
        const sabor = dato('opuesto', 'sabor');
        const lineas = [
          rt('**Mismo contexto:** imaginar que lo muerden.'),
          rt('**Otra relación:** «es» y «lo opuesto de».'),
          rt(`Cambió la **red**: el sabor ácido llegó a ${W.coord} y se invirtió en ${W.opu} (como ${ALUMNO ? 'RANU' : 'VUNE'} en el lab 04).`),
        ].map((n) => {
          n.classList.add('oculto', 'linea5');
          return n;
        });
        if (ALUMNO && sabor?.respuesta === 'ns') lineas.push(el('p', { class: 'resumen-nota oculto linea5', text: '«No se puede saber» también vale: lo opuesto de ácido no es tan claro como lo opuesto de caliente.' }));
        const nombre = concepto('Clave relacional (Crel)', 'Crel', 'Lo que selecciona qué relación se deriva.');
        diapo({
          etiqueta: 'Resultados',
          titulo: 'Cambió la red',
          extra: el(
            'div',
            { class: 'res5' },
            el(
              'div',
              { class: 'res5__barras' },
              el('p', { class: 'res3__rotulo', text: t('Al imaginar · lo que marcó la clase', 'Al imaginar · lo que marcaste') }),
              barras([
                { rotulo: `${W.coord} · es un limón`, valor: valor('imaginar', 'boca'), pie: 'Sabor: como el limón' },
                { rotulo: `${W.opu} · lo opuesto`, valor: valor('opuesto', 'boca'), pie: `Sabor: ${sabor ? sabor.texto.toLowerCase() : '—'}` },
              ], 'barras5--dos'),
            ),
            el('div', { class: 'res5__texto' }, lineas, nombre),
          ),
          clase: 'diapo--res5',
        });
        await revelar([...lineas, nombre], '→ seguir');
        await esperarAvance('→ en resumen');
        await cierreTres({
          titulo: 'Lo que acaba de pasar',
          hiciste: t('Leyeron la misma frase en tres contextos: una lista del supermercado, describir cómo es e imaginar que lo muerden. Después cambiamos solo una palabra: «es» por «lo opuesto de».', 'Leíste la misma frase en tres contextos: una lista del supermercado, describir cómo es e imaginar que lo muerdes. Después cambiamos solo una palabra: «es» por «lo opuesto de».'),
          significa: 'Con la frase igual, el **contexto** decidió qué efecto tuvo: eso es la **clave funcional** (Cfunc), que selecciona qué función viaja. Al cambiar la palabra de relación cambió la **red**: eso es la **clave relacional** (Crel), que selecciona qué relación se deriva.',
          responde: '¿Por qué una misma frase a veces nos afecta mucho y otras casi nada? Porque depende de las dos claves. En consulta, esto permite cambiar el contexto en que aparece un pensamiento sin discutir su contenido.',
        });
        await esperarAvance();
      },
    },
    {
      parte: PARTES.p3,
      nombre: t('Mi jefe es un león: en la reunión', 'Mi tía es un huracán: en el almuerzo'),
      fase: 'lugar1',
      notas: 'Casi todos eligen la primera opción.',
      async ejecutar() {
        await preguntar(
          { fase: 'lugar1', pregunta: 'espera', contexto: ALUMNO ? 'almuerzo' : 'reunion', relacion: 'coordinacion' },
          {
            etiqueta: `La misma frase en dos lugares · ${W.lugar1Largo.replace('En ', 'en ')}`,
            escena: el('div', { class: 'lugar5' }, escenaLugar('lugar1'), globo(DICHO.lugar1)),
            pregunta: preguntaEspera,
            opciones: [{ id: 'fiereza', texto: ESPERA.fiereza }, { id: 'melena', texto: ESPERA.melena }, NS],
          },
        );
        await esperar(550);
      },
    },
    {
      parte: PARTES.p3,
      nombre: t('Mi jefe es un león: en la fiesta de disfraces', 'Mi tía es un huracán: en la fiesta de disfraces'),
      fase: 'fiesta',
      notas: 'Es la respuesta al adelanto del lab 04. La relación de coordinación no cambió: cambió qué función selecciona el contexto.',
      async ejecutar() {
        await preguntar(
          { fase: 'fiesta', pregunta: 'espera', contexto: 'fiesta', relacion: 'coordinacion' },
          {
            etiqueta: 'La misma frase en dos lugares · en la fiesta de disfraces',
            escena: el('div', { class: 'lugar5' }, escenaLugar('fiesta'), globo(DICHO.fiesta)),
            pregunta: preguntaEspera,
            opciones: [{ id: 'melena', texto: ESPERA.melena }, { id: 'fiereza', texto: ESPERA.fiereza }, NS],
          },
        );
        await esperar(550);
        const lado = (lugar, fase, titulo) =>
          el('div', { class: 'lado5' }, el('div', { class: 'lado5__escena' }, escenaLugar(lugar)), el('p', { class: 'lado5__titulo', text: titulo }), el('p', { class: 'lado5__frase', text: METAFORA }), el('p', { class: 'lado5__resp' }, el('span', { text: t('La clase:', 'Tú:') }), ' ', el('strong', { text: dato(fase, 'espera')?.texto || '—' })));
        const cierre = el('p', { class: 'cierre-linea oculto' }, `La misma frase, la misma relación. ${W.lugar1Largo}, viajó ${NOMBRE_ESPERA.fiereza}; en la fiesta, `, el('strong', { text: `${NOMBRE_ESPERA.melena}.` }));
        diapo({
          etiqueta: 'La misma frase en dos lugares',
          extra: [el('div', { class: 'par5 par5--lados' }, lado('lugar1', 'lugar1', W.lugar1Largo), lado('fiesta', 'fiesta', 'En la fiesta de disfraces')), cierre],
          clase: 'diapo--ancha5',
        });
        await esperarAvance('→ seguir');
        cierre.classList.remove('oculto');
        await esperarAvance();
      },
    },
    {
      parte: PARTES.cierre,
      nombre: 'Crel y Cfunc: la tabla de cuatro casillas',
      notas: 'Remarca que los dos son contexto: no están en los estímulos ni en la persona. Por eso se pueden cambiar.',
      async ejecutar() {
        const celda = (txt, extra = '') => el('div', { class: `tabla5__celda oculto ${extra}`.trim() }, txt);
        const c1 = celda('(la frase sola)', 'tabla5__celda--vacia');
        const c2 = celda(`${W.coord}: lista, color, mordida · ${t('el jefe', 'la tía')} en ${W.lugar1} y en la fiesta`);
        const c3 = celda(`${W.coord} y ${W.opu} al imaginar`);
        const c4 = celda('—', 'tabla5__celda--vacia');
        const cab = (txt) => el('div', { class: 'tabla5__cab', text: txt });
        const tabla = el('div', { class: 'tabla5', role: 'table', 'aria-label': 'Tabla de cuatro casillas: Crel y Cfunc' }, el('div', { class: 'tabla5__esquina' }), cab('Mismo Cfunc'), cab('Otro Cfunc'), cab('Mismo Crel'), c1, c2, cab('Otro Crel'), c3, c4);
        const defs = [
          rt('**Crel:** decide **qué relación** se deriva («es», «lo opuesto de», «más que»). Cambiarlo cambia la red.', 'p', 'def5 oculto'),
          rt('**Cfunc:** decide **qué función** viaja por esa red (el sabor, el color, la fiereza, la melena). Cambiarlo cambia qué se transforma, sin tocar la red.', 'p', 'def5 oculto'),
        ];
        const consigna = el('p', { class: 'cierre-linea oculto' }, 'El Crel decide ', el('strong', { text: 'qué relación' }), '. El Cfunc decide ', el('strong', { text: 'qué función viaja' }), '.');
        diapo({ etiqueta: 'Cierre', titulo: 'Crel y Cfunc', extra: [tabla, el('div', { class: 'defs5' }, defs), consigna], clase: 'diapo--ancha5' });
        await revelar([c1, c2, c3, c4, ...defs, consigna], '→ seguir');
        await esperarAvance();
      },
    },
    {
      parte: PARTES.cierre,
      nombre: 'En consulta: cambiar el contenido o cambiar el contexto',
      notas: 'Distingue dos formas de intervenir: cambiar la red (agregar relaciones nuevas, como en el ejemplo) o cambiar el contexto en el que la red controla la conducta. Las dos son válidas; la segunda es la que el lab de hoy permite entender.',
      async ejecutar() {
        const l1 = el('p', { class: 'cierre-linea oculto' }, 'El terapeuta propone ', el('strong', { text: 'otra relación' }), ' para fracasar: cambia el contenido de la red.');
        const l2 = el('p', { class: 'cierre-linea oculto' }, 'Pero la frase «fracasar es ser inútil» sigue ahí. ', el('strong', { text: '¿Se puede trabajar sin discutirla?' }));
        diapo({
          etiqueta: 'En consulta',
          titulo: 'Cambiar el contenido o cambiar el contexto',
          extra: [
            el(
              'div',
              { class: 'par5 par5--consulta' },
              el('div', { class: 'tarjeta5 voz5' }, el('p', { class: 'tarjeta5__rotulo', text: 'Consultante' }), el('p', { class: 'voz5__frase', text: '«Fracasar es ser inútil.»' })),
              el('div', { class: 'tarjeta5 voz5 voz5--terapeuta' }, el('p', { class: 'tarjeta5__rotulo', text: 'Terapeuta' }), el('p', { class: 'voz5__frase', text: '«Fracasar se parece más a aprender.»' })),
            ),
            l1,
            l2,
          ],
          clase: 'diapo--ancha5',
        });
        await revelar([l1, l2], '→ seguir');
        await esperarAvance();
      },
    },
    {
      parte: PARTES.cierre,
      nombre: '«Estoy teniendo el pensamiento de que…»',
      fase: 'pesos',
      notas: 'Después de cada versión, la clase dice cuánto pesa la frase (1 a 5). Es la misma lógica que con el limón: la red no se borra, cambia qué función viaja. Se desarrolla en el lab 09 (el yo como contexto).',
      async ejecutar() {
        const versiones = ['Soy un fracaso.', 'Estoy pensando que soy un fracaso.', 'Estoy teniendo el pensamiento de que soy un fracaso.'];
        const hechas = [];
        const pila = () => el('ol', { class: 'pila5' }, hechas.map(([txt, v]) => el('li', {}, el('span', { text: txt }), el('span', { class: 'pila5__peso', text: `pesa ${v}` }))));
        for (let i = 0; i < versiones.length; i++) {
          const r = await preguntar(
            { fase: 'pesos', pregunta: `peso${i + 1}`, contexto: ['frase', 'pensando', 'teniendo-el-pensamiento'][i], relacion: 'coordinacion' },
            {
              etiqueta: `La misma frase, otro contexto · ${i + 1} de 3`,
              arriba: hechas.length ? pila() : null,
              pregunta: el('div', {}, el('p', { class: 'version5', text: `«${versiones[i]}»` }), el('p', { class: 'ensayo5__pregunta', text: '¿Cuánto pesa esta frase?' })),
              opciones: ESCALA,
              escala: true,
            },
          );
          hechas.push([versiones[i], r.eleccion]);
          await esperar(550);
        }
        const final = el('p', { class: 'cierre-linea oculto' }, 'La relación «yo es fracaso» sigue ahí. Cambió el contexto: ahora es un ', el('strong', { text: 'pensamiento que se observa' }), '. Eso es la ', el('strong', { text: 'defusión' }), '.');
        diapo({
          etiqueta: 'La misma frase, otro contexto',
          titulo: '¿Cuánto pesa?',
          extra: [barras(hechas.map(([txt, v], i) => ({ rotulo: ['«Soy un fracaso»', '«Estoy pensando que…»', '«Estoy teniendo el pensamiento de que…»'][i], valor: Number(v) })), 'barras5--pesos'), final],
          clase: 'diapo--ancha5',
        });
        await esperarAvance('→ seguir');
        final.classList.remove('oculto');
        await esperarAvance();
      },
    },
    {
      parte: PARTES.cierre,
      nombre: 'Adelanto: ¿por qué cuesta tanto soltar una frase?',
      fase: 'soltar',
      notas: 'Gancho hacia el laboratorio 06 (coherencia). Marca lo que dice la mayoría y no lo comentes.',
      async ejecutar() {
        await preguntar(
          { fase: 'soltar', pregunta: 'motivo', contexto: 'adelanto', relacion: 'coordinacion' },
          {
            etiqueta: 'Adelanto',
            pregunta: el('p', { class: 'ensayo5__pregunta ensayo5__pregunta--grande', text: 'Si «soy un fracaso» no ayuda, ¿por qué cuesta tanto dejar de creerla?' }),
            opciones: [{ id: 'verdad', texto: 'Porque es verdad' }, { id: 'encaja', texto: 'Porque encaja con todo lo demás que pienso' }, NS],
          },
        );
        await esperar(600);
        diapo({ etiqueta: 'Adelanto', titulo: '¿Por qué cuesta tanto soltar una frase?', cuerpo: ['Lo veremos en el **laboratorio 06**.'], clase: 'diapo--pregunta' });
        if (ALUMNO) {
          await esperarAvance('→ ver tus respuestas', 'Ver mis respuestas');
          borrarGuardado();
          resumenAlumno();
          pista.textContent = '';
          return;
        }
        await esperarAvance('Fin del experimento', 'Volver al inicio');
        irA(0);
      },
    },
  ];

  // ---------- Barra de pasos, índice y recorrido ----------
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

  // Respuestas "supuestas" cuando se salta hacia adelante sin responder: así los resultados se ven completos.
  // Son las del patrón esperado de la especificación (lista ≈ cómo es < imaginar; con la oposición, menos salivación).
  const SUPUESTOS = {
    lista: [['orden', 'lista', 'despues', 'Después'], ['boca', 'lista', '1', 'Nada']],
    describir: [['color', 'descripcion', 'amarillo', 'Amarillo o verde'], ['forma', 'descripcion', 'ovalada', 'Ovalada'], ['boca', 'descripcion', '2', 'Poco']],
    imaginar: [['boca', 'imaginar', '4', 'Bastante']],
    opuesto: [['sabor', 'imaginar', 'dulce', 'Dulce o suave'], ['boca', 'imaginar', '2', 'Poco']],
    lugar1: [['espera', ALUMNO ? 'almuerzo' : 'reunion', 'fiereza', ESPERA.fiereza]],
    fiesta: [['espera', 'fiesta', 'melena', ESPERA.melena]],
  };

  function irA(i) {
    abortarTodo();
    // Al volver a un paso, se olvidan sus respuestas y las de los pasos siguientes.
    const fasesPosteriores = new Set(PASOS.slice(i).map((p) => p.fase).filter(Boolean));
    estado.registro = estado.registro.filter((r) => !fasesPosteriores.has(r.fase));
    for (const p of PASOS.slice(0, i)) {
      if (!SUPUESTOS[p.fase] || estado.registro.some((r) => r.fase === p.fase)) continue;
      for (const [pregunta, contexto, respuesta, texto] of SUPUESTOS[p.fase]) {
        estado.registro.push({ fase: p.fase, pregunta, contexto, relacion: p.fase === 'opuesto' ? 'oposicion' : 'coordinacion', respuesta, texto, latencia: 0, supuesto: true });
      }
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
