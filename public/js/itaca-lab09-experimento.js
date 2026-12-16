// Laboratorio 09 · La fábrica del yo (espacio ITACA). Un solo motor con dos modos, según data-modo:
//   · "clase" (zona docente, /itaca/docente/lab-09): Leo lo proyecta y lo conduce con el teclado o el control remoto.
//   · "alumno" (/itaca/09-fabrica-yo/experimento): cada alumno lo repite a su ritmo, con otros estímulos.
// Tres actos: la palabra que cambia de dueño (deícticos), tres maneras de decir yo (las tres columnas) y el alfiler
// (el yo como contexto). Especificación: docs/itaca/contenido/09-fabrica-yo.md, página "1 · El experimento" (20 pasos).
// Estructura tomada del motor del lab 02 (public/js/itaca-lab02-experimento.js): mismas teclas, barra de pasos, notas e índice.
// Respeta la CSP: sin onclick, sin scripts ni estilos en línea (lo que se mueve se asigna por CSSOM o con element.animate).
// Estilos: src/styles/itaca-lab01.css y itaca-lab02.css (estructura común) y src/styles/itaca-lab09.css (lo propio).
// Docente: no se guarda nada. Alumno: su paso y sus respuestas, solo en su navegador; lo que escribe en el acto 2 se borra
// al terminar o al empezar de nuevo.
//
// Teclas: → / espacio / AvPág / Enter avanzar · ← / RePág paso anterior · 1 2 3 elegir · 1 a 5 escala
//         D la clase se dividió (docente, acto 1) · F pantalla completa · I índice · N notas · P pausa (alumno)
//         R reiniciar · Esc cerrar paneles.
(() => {
  'use strict';

  const escena = document.querySelector('[data-lab09]');
  if (!escena) return;

  const ALUMNO = escena.dataset.modo === 'alumno';
  const t = (clase, alumno) => (ALUMNO ? alumno : clase);
  const SVGNS = 'http://www.w3.org/2000/svg';
  const ABORT = Symbol('abort');
  const MOVIMIENTO = !window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  // ---------- Estímulos (tabla "Estímulos" de la especificación) ----------
  const CFG = ALUMNO
    ? {
        yo: { forma: 'triangulo', color: 'verde', nombre: 'un triángulo verde', opcion: 'El triángulo verde' },
        tu: { forma: 'estrella', color: 'naranja', nombre: 'una estrella naranja', opcion: 'La estrella naranja' },
        asiento: 'banco',
        aqui: { color: 'verde', nombre: 'el banco verde', opcion: 'En el banco verde' },
        alli: { color: 'gris', nombre: 'el banco gris', opcion: 'En el banco gris' },
        ayer: { texto: 'Ayer yo cocinaba', opcion: 'Cocinar', icono: 'olla' },
        hoy: { texto: 'Hoy salgo a correr', opcion: 'Salir a correr', icono: 'zapatilla' },
        planos: [
          { id: 'cuarto', titulo: 'Tu cuarto, ahora', texto: 'Este es tu cuarto, ahora.' },
          { id: 'escuela', titulo: 'Tu escuela, a los 10 años', texto: 'Recuerda tu escuela a los 10 años. ¿Dónde estás parado en el recuerdo?' },
          { id: 'playa', titulo: 'Una playa, el próximo verano', texto: 'Imagina que llegas a una playa el próximo verano.' },
        ],
        persona: 'Renata',
        red: ['SOY ABURRIDA', 'NADIE ME ESCUCHA', 'SOBRO EN TODAS PARTES'],
        adjetivo: 'ABURRIDA',
        pensamiento: 'soy aburrida',
        funciones: ['vergüenza', 'quedarse callada'],
        siSoy: 'Si yo **es** aburrida, todo lo que diga es de una aburrida.',
        otros: ['noto sueño', 'recuerdo una risa con mi prima', 'quiero aprender guitarra'],
        frase: 'No sirvo para esto',
      }
    : {
        yo: { forma: 'cuadrado', color: 'rojo', nombre: 'un cuadrado rojo', opcion: 'El cuadrado rojo' },
        tu: { forma: 'circulo', color: 'azul', nombre: 'un círculo azul', opcion: 'El círculo azul' },
        asiento: 'silla',
        aqui: { color: 'azul', nombre: 'la silla azul', opcion: 'En la silla azul' },
        alli: { color: 'negro', nombre: 'la silla negra', opcion: 'En la silla negra' },
        ayer: { texto: 'Ayer yo leía un libro', opcion: 'Leer un libro', icono: 'libro' },
        hoy: { texto: 'Hoy veo una película', opcion: 'Ver una película', icono: 'pelicula' },
        planos: [
          { id: 'sala', titulo: 'Esta sala', texto: 'El plano de esta sala.' },
          { id: 'casa', titulo: 'La casa de cuando tenías 8 años', texto: 'Recuerden esa casa. ¿Dónde están parados en el recuerdo?' },
          { id: 'trabajo', titulo: 'Tu trabajo, mañana', texto: 'Imaginen que llegan mañana.' },
        ],
        persona: 'Ignacio',
        red: ['SOY INÚTIL', 'SIEMPRE FALLO', 'NADIE ME QUIERE'],
        adjetivo: 'INÚTIL',
        pensamiento: 'soy inútil',
        funciones: ['vergüenza', 'no intentar'],
        siSoy: 'Si yo **es** inútil, todo lo que haga es de un inútil.',
        otros: ['noto cansancio', 'recuerdo el examen aprobado', 'quiero ayudar a mi hermana'],
        frase: 'Soy un desastre',
      };

  const estado = { registro: [], cols: { c1: [], c2: [], c3: [] } };
  let idTarjeta = 0;

  // ---------- Íconos ----------
  const ICONOS = {
    check: ['m5 12.5 4.5 4.5L19 7.5'],
    x: ['M6 6l12 12', 'M18 6 6 18'],
    arrow: ['M5 12h14', 'm13 6 6 6-6 6'],
    pause: ['M8 5v14', 'M16 5v14'],
    expand: ['M4 9V4h5', 'M20 9V4h-5', 'M4 15v5h5', 'M20 15v5h-5'],
    list: ['M9 6h11', 'M9 12h11', 'M9 18h11', 'M4.5 6h.01', 'M4.5 12h.01', 'M4.5 18h.01'],
    note: ['M5 4h14v16H5z', 'M9 9h6', 'M9 13h6'],
    plus: ['M12 5v14', 'M5 12h14'],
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
  function texto(x, y, contenido, clase, extra = {}) {
    const n = svg('text', { x, y, 'text-anchor': 'middle', class: clase, ...extra });
    n.textContent = contenido;
    return n;
  }
  function rt(txt, tag = 'p', clase = 'diapo-texto') {
    const partes = txt.split(/\*\*(.+?)\*\*/g);
    return el(tag, { class: clase }, partes.map((p, i) => (i % 2 ? el('strong', { text: p }) : p)));
  }
  function ico(nombre, clase = '') {
    const s = svg('svg', { viewBox: '0 0 24 24', class: `il-ico ${clase}`.trim(), 'aria-hidden': 'true', focusable: 'false' });
    for (const d of ICONOS[nombre]) s.append(svg('path', { d }));
    return s;
  }
  const sinAcentos = (s) => s.toLowerCase().normalize('NFD').replace(/[̀-ͯ]/g, '');
  const segundos = (ms) => `${(ms / 1000).toFixed(1).replace('.', ',')} s`;

  // ---------- Esqueleto de la escena ----------
  const emblema = escena.querySelector('[data-emblema] svg')?.cloneNode(true) || null;
  const URL_SIGUIENTE = escena.dataset.siguiente || '/itaca';
  const PREF_NOTAS = 'itaca-lab01-notas';

  const soltarFoco = (e) => {
    if (e.detail > 0) e.currentTarget.blur();
  };
  const boton = (txt, tecla, accion, icono) => {
    const b = el('button', { type: 'button', class: 'esc-btn', 'aria-keyshortcuts': tecla }, icono ? ico(icono) : null, txt);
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
    el('p', { class: 'esc-titulo' }, emblema, el('span', { class: 'esc-titulo__texto' }, el('span', { class: 'esc-lab', text: 'Laboratorio 09 de 09' }), el('span', { class: 'esc-nombre', text: 'La fábrica del yo' }))),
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
  function diapo({ etiqueta, titulo, cuerpo: textos = [], extra = null, clase = '' }) {
    const n = el(
      'div',
      { class: `diapo y9 ${clase}`.trim() },
      etiqueta && el('p', { class: 'diapo-etiqueta', text: etiqueta }),
      titulo && el('h2', { class: 'diapo-titulo', text: titulo }),
      textos.map((c) => (typeof c === 'string' ? rt(c) : c)),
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
  const silencio = (p) => p.catch((e) => {
    if (e !== ABORT) throw e;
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
  function esperarAvance(txt = '→ o espacio para seguir', etiqueta = 'Siguiente') {
    return cancelable((listo) => {
      avance = listo;
      pista.textContent = txt;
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

  const escribiendo = (e) => e.target instanceof Element && e.target.matches('input, textarea, select, [contenteditable]');
  document.addEventListener('keydown', (e) => {
    if (e.altKey || e.ctrlKey || e.metaKey) return;
    const k = e.key;
    if (escribiendo(e)) {
      if (k === 'Escape') e.target.blur();
      return;
    }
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
  async function revelar(nodos, txt = '→ mostrar el siguiente') {
    for (const n of nodos) {
      await esperarAvance(txt);
      n.classList.remove('oculto');
    }
  }
  // Un texto que cambia por clics en el mismo lugar (para que el paso quepa sin bajar).
  async function rotar(caja, textos, txt = '→ seguir') {
    for (const tx of textos) {
      await esperarAvance(txt);
      caja.replaceChildren(typeof tx === 'string' ? rt(tx, 'p', 'y9-rotulo__texto') : tx);
      caja.classList.remove('oculto');
      reanimar(caja, 'y9-aparece');
    }
  }
  function reanimar(nodo, clase) {
    nodo.classList.remove(clase);
    void nodo.offsetWidth;
    nodo.classList.add(clase);
  }

  function puntos(total, hechos) {
    return el(
      'ol',
      { class: 'puntos', 'aria-label': `Pregunta ${hechos + 1} de ${total}` },
      Array.from({ length: total }, (_, i) => el('li', { class: i < hechos ? 'punto punto--hecho' : i === hechos ? 'punto punto--actual' : 'punto' })),
    );
  }

  // ---------- Votación: opciones de texto, la clase elige y Leo marca la mayoría ----------
  // zona: donde se dibuja. registro: objeto que se completa. conD: el docente puede marcar "la clase se dividió".
  // Devuelve { i, ms, botones }. Con conD, la tecla D sigue activa hasta que se avance.
  function votar({ zona, opciones, registro = null, conD = false, total = 0, hecho = 0, clase = '', teclas = true }) {
    return cancelable((listo) => {
      const marcaD = !ALUMNO && conD ? el('button', { type: 'button', class: 'y9-d', 'aria-pressed': 'false', 'aria-keyshortcuts': 'D' }, el('kbd', { text: 'D' }), el('span', { text: 'La clase se dividió' })) : null;
      const alternarD = () => {
        if (!marcaD) return;
        registro.d = !registro.d;
        marcaD.setAttribute('aria-pressed', String(registro.d));
      };
      marcaD?.addEventListener('click', (e) => {
        soltarFoco(e);
        alternarD();
      });
      const botones = opciones.map((o, i) => {
        const b = el('button', { type: 'button', class: 'opcion opcion--texto', 'aria-keyshortcuts': teclas ? String(i + 1) : null }, el('span', { text: o }), teclas ? el('span', { class: 'opcion-tecla', text: String(i + 1) }) : null);
        b.addEventListener('click', () => elegir(i));
        return b;
      });
      zona.replaceChildren(...[total ? puntos(total, hecho) : null, el('div', { class: `opciones opciones--texto y9-opciones ${clase}`.trim() }, botones), marcaD].filter(Boolean));
      if (registro && conD) registro.d = false;
      pista.textContent = t(`La clase elige: ${opciones.map((_, i) => i + 1).join(', ')}${conD ? ' · D si se dividió' : ''}`, 'Elige tu respuesta');
      const inicio = performance.now();
      let respondido = false;
      const soloD = (e) => {
        if (marcaD && e.key.toLowerCase() === 'd') {
          e.preventDefault();
          alternarD();
          return true;
        }
        return false;
      };
      function elegir(i) {
        if (respondido) return;
        respondido = true;
        manejadorTecla = marcaD ? soloD : null;
        botones.forEach((b) => (b.disabled = true));
        botones[i].classList.add('opcion--elegida');
        listo({ i, ms: performance.now() - inicio, botones });
      }
      manejadorTecla = (e) => {
        if (soloD(e)) return true;
        const i = Number(e.key) - 1;
        if (teclas && i >= 0 && i < botones.length) {
          e.preventDefault();
          elegir(i);
          return true;
        }
        return false;
      };
    });
  }

  // Escala de 1 a 5 (paso 16), con las teclas 1 a 5.
  const ESCALA = ['Nada', 'Poco', 'Algo', 'Bastante', 'Mucho'];
  function escala(zona) {
    return cancelable((listo) => {
      const botones = ESCALA.map((nombre, i) => {
        const b = el('button', { type: 'button', class: 'y9-escala__op', 'aria-keyshortcuts': String(i + 1) }, el('strong', { text: String(i + 1) }), el('span', { text: nombre }));
        b.addEventListener('click', () => elegir(i));
        return b;
      });
      zona.replaceChildren(el('div', { class: 'y9-escala', role: 'group', 'aria-label': 'Cuánto pesa, de 1 a 5' }, botones));
      pista.textContent = t('La clase dice de 1 a 5: teclas 1 a 5', 'Elige de 1 a 5');
      let hecho = false;
      function elegir(i) {
        if (hecho) return;
        hecho = true;
        manejadorTecla = null;
        botones.forEach((b) => (b.disabled = true));
        botones[i].classList.add('is-elegido');
        listo(i + 1);
      }
      manejadorTecla = (e) => {
        const i = Number(e.key) - 1;
        if (i >= 0 && i < 5) {
          e.preventDefault();
          elegir(i);
          return true;
        }
        return false;
      };
    });
  }

  // ---------- Dibujos ----------
  function persona(x, base, cabeza, alto, color) {
    const g = svg('g', { class: `fig fig--${color}` });
    g.append(svg('circle', { cx: x, cy: base - alto - cabeza, r: cabeza, class: 'fig__cabeza' }));
    g.append(svg('path', { d: `M${x - cabeza * 1.1} ${base} V${base - alto * 0.7} Q${x - cabeza * 1.1} ${base - alto - 2} ${x} ${base - alto - 2} Q${x + cabeza * 1.1} ${base - alto - 2} ${x + cabeza * 1.1} ${base - alto * 0.7} V${base} Z`, class: 'fig__cuerpo' }));
    g.append(svg('path', { d: `M${x - cabeza * 0.45} ${base - alto - cabeza + cabeza * 0.15} h0.01 M${x + cabeza * 0.45} ${base - alto - cabeza + cabeza * 0.15} h0.01 M${x - cabeza * 0.35} ${base - alto - cabeza + cabeza * 0.6} Q${x} ${base - alto - cabeza + cabeza * 0.9} ${x + cabeza * 0.35} ${base - alto - cabeza + cabeza * 0.6}`, class: 'fig__cara' }));
    return g;
  }
  function forma(tipo, cx, cy, r, color) {
    const clase = `y9-forma y9-color--${color}`;
    if (tipo === 'cuadrado') return svg('rect', { x: cx - r, y: cy - r, width: 2 * r, height: 2 * r, rx: 5, class: clase });
    if (tipo === 'circulo') return svg('circle', { cx, cy, r: r * 1.08, class: clase });
    if (tipo === 'triangulo') return svg('path', { d: `M${cx} ${cy - r * 1.05} L${cx + r * 1.15} ${cy + r * 0.9} L${cx - r * 1.15} ${cy + r * 0.9} Z`, class: clase });
    const p = [];
    for (let i = 0; i < 10; i++) {
      const a = -Math.PI / 2 + (i * Math.PI) / 5;
      const rr = i % 2 ? r * 0.5 : r * 1.15;
      p.push(`${(cx + rr * Math.cos(a)).toFixed(1)} ${(cy + rr * Math.sin(a)).toFixed(1)}`);
    }
    return svg('path', { d: `M${p.join(' L')} Z`, class: clase });
  }
  // Grupo que entra por un lado al aparecer la escena (igual para los dos lados: no da pistas).
  const entra = (lado, ...hijos) => {
    const g = svg('g', { class: `y9-entra y9-entra--${lado}` });
    g.append(...hijos);
    return g;
  };
  const rotuloFig = (x, y, txt) => texto(x, y, txt, 'y9-rotulo-fig');

  // Acto 1 · yo-tú: dos personas, cada una con su objeto.
  function escenaObjetos() {
    const s = svg('svg', { viewBox: '0 0 640 290', class: 'y9-escena', role: 'img', 'aria-label': `A la izquierda, YO, con ${CFG.yo.nombre}. A la derecha, TÚ, con ${CFG.tu.nombre}.` });
    s.append(svg('line', { x1: 20, y1: 240, x2: 620, y2: 240, class: 'esc-suelo' }));
    s.append(entra('izq', persona(150, 240, 26, 104, 'papa'), forma(CFG.yo.forma, 250, 176, 34, CFG.yo.color), rotuloFig(150, 278, 'YO')));
    s.append(entra('der', persona(490, 240, 26, 104, 'nico'), forma(CFG.tu.forma, 390, 176, 34, CFG.tu.color), rotuloFig(490, 278, 'TÚ')));
    return s;
  }
  function asiento(x, base, color) {
    const g = svg('g', { class: `y9-asiento y9-color--${color}` });
    if (CFG.asiento === 'banco') {
      g.append(svg('rect', { x: x - 70, y: base - 92, width: 140, height: 14, rx: 4 }));
      g.append(svg('rect', { x: x - 76, y: base - 54, width: 152, height: 14, rx: 4 }));
      g.append(svg('path', { d: `M${x - 62} ${base - 78} V${base - 54} M${x + 62} ${base - 78} V${base - 54} M${x - 64} ${base - 40} V${base} M${x + 64} ${base - 40} V${base}`, class: 'y9-asiento__patas' }));
    } else {
      g.append(svg('rect', { x: x - 44, y: base - 138, width: 14, height: 98, rx: 4 }));
      g.append(svg('rect', { x: x - 44, y: base - 54, width: 92, height: 14, rx: 4 }));
      g.append(svg('path', { d: `M${x - 37} ${base - 40} V${base} M${x + 40} ${base - 40} V${base}`, class: 'y9-asiento__patas' }));
    }
    return g;
  }
  // Acto 1 · aquí-allí: cada uno sentado en su asiento.
  function escenaAsientos() {
    const s = svg('svg', { viewBox: '0 0 640 290', class: 'y9-escena', role: 'img', 'aria-label': `A la izquierda, YO, sentado aquí, en ${CFG.aqui.nombre}. A la derecha, TÚ, sentado allí, en ${CFG.alli.nombre}.` });
    s.append(svg('line', { x1: 20, y1: 240, x2: 620, y2: 240, class: 'esc-suelo' }));
    s.append(entra('izq', persona(176, 186, 22, 62, 'papa'), asiento(170, 240, CFG.aqui.color), rotuloFig(170, 278, 'YO · aquí')));
    s.append(entra('der', persona(476, 186, 22, 62, 'nico'), asiento(470, 240, CFG.alli.color), rotuloFig(470, 278, 'TÚ · allí')));
    return s;
  }
  const ICONOS_MOMENTO = {
    libro: 'M-36 -22 Q-18 -30 0 -22 Q18 -30 36 -22 V20 Q18 12 0 20 Q-18 12 -36 20 Z M0 -22 V20',
    pelicula: 'M-38 -26 H38 V24 H-38 Z M-8 -12 L14 -1 L-8 10 Z',
    olla: 'M-32 -8 H32 V14 Q32 26 20 26 H-20 Q-32 26 -32 14 Z M-40 -8 H40 M-12 -18 H12 M-8 -30 Q-2 -36 -8 -42 M6 -30 Q12 -36 6 -42',
    zapatilla: 'M-38 16 V-8 H-24 L-19 0 L6 5 Q34 8 36 16 Z M-38 22 H36',
  };
  // Acto 1 · ahora-entonces: dos momentos en una línea de tiempo.
  function escenaMomentos() {
    const s = svg('svg', { viewBox: '0 0 640 290', class: 'y9-escena', role: 'img', 'aria-label': `Una línea de tiempo. Ayer: ${CFG.ayer.texto.toLowerCase()}. Hoy: ${CFG.hoy.texto.toLowerCase()}.` });
    s.append(svg('path', { d: 'M40 200 H596 M584 190 L600 200 L584 210', class: 'y9-linea-tiempo' }));
    const momento = (x, m, cuando, lado) => {
      const ic = svg('g', { transform: `translate(${x} 108) scale(1.5)` });
      ic.append(svg('path', { d: ICONOS_MOMENTO[m.icono], class: 'y9-icono-momento' }));
      return entra(lado, svg('circle', { cx: x, cy: 200, r: 10, class: 'y9-punto-tiempo' }), ic, texto(x, 240, cuando, 'y9-rotulo-fig'), texto(x, 272, m.texto.replace(/^(Ayer|Hoy) /, ''), 'y9-rotulo-sub'));
    };
    s.append(momento(180, CFG.ayer, 'AYER', 'izq'), momento(460, CFG.hoy, 'HOY', 'der'));
    return s;
  }

  // El alfiler "usted está aquí": un mismo componente SVG en todos los planos.
  function alfiler(x, y, rotulo = 'USTED ESTÁ AQUÍ', escalaA = 1) {
    const g = svg('g', { class: 'y9-alfiler', transform: `translate(${x} ${y}) scale(${escalaA})` });
    const dentro = svg('g', { class: 'y9-alfiler__caida' });
    dentro.append(svg('ellipse', { cx: 0, cy: 2, rx: 12, ry: 4, class: 'y9-alfiler__sombra' }));
    dentro.append(svg('path', { d: 'M0 0 C-6 -12 -20 -24 -20 -40 A20 20 0 1 1 20 -40 C20 -24 6 -12 0 0 Z', class: 'y9-alfiler__cuerpo' }));
    dentro.append(svg('circle', { cx: 0, cy: -40, r: 7.5, class: 'y9-alfiler__ojo' }));
    if (rotulo) {
      const w = rotulo.length * 9.6 + 26;
      dentro.append(svg('rect', { x: -w / 2, y: -96, width: w, height: 30, rx: 15, class: 'y9-alfiler__cartel' }));
      dentro.append(texto(0, -75, rotulo, 'y9-alfiler__texto'));
    }
    g.append(dentro);
    return g;
  }
  function alfilerSuelto(rotulo, clase = '') {
    const s = svg('svg', { viewBox: '-110 -104 220 112', class: `y9-alfiler-svg ${clase}`.trim(), role: 'img', 'aria-label': `Alfiler: ${rotulo || 'usted está aquí'}` });
    s.append(alfiler(0, 0, rotulo));
    return s;
  }

  // Tres dibujos de la cámara (paso 10): la foto de carnet, el video en vivo y quien sostiene la cámara.
  function camara(tipo) {
    const s = svg('svg', { viewBox: '0 0 160 110', class: `y9-cam y9-cam--${tipo}`, 'aria-hidden': 'true' });
    const add = (tag, a) => { const n = svg(tag, a); s.append(n); return n; };
    if (tipo === 'carnet') {
      add('rect', { x: 18, y: 14, width: 124, height: 82, rx: 8, class: 'y9-cam__marco' });
      add('circle', { cx: 52, cy: 46, r: 13, class: 'y9-cam__persona' });
      add('path', { d: 'M30 84c3-16 14-22 22-22s19 6 22 22', class: 'y9-cam__persona' });
      for (const [y, w] of [[40, 50], [54, 42], [68, 34]]) add('rect', { x: 84, y, width: w, height: 6, rx: 3, class: 'y9-cam__linea' });
    } else if (tipo === 'vivo') {
      add('rect', { x: 14, y: 14, width: 132, height: 82, rx: 8, class: 'y9-cam__marco' });
      add('circle', { cx: 30, cy: 28, r: 5, class: 'y9-cam__rec' });
      add('path', { d: 'M26 70 Q46 46 66 66 T106 62 T138 56', class: 'y9-cam__onda' });
      add('rect', { x: 36, y: 80, width: 88, height: 8, rx: 4, class: 'y9-cam__linea' });
    } else {
      add('rect', { x: 40, y: 34, width: 80, height: 52, rx: 8, class: 'y9-cam__cuerpo' });
      add('rect', { x: 62, y: 24, width: 30, height: 12, rx: 3, class: 'y9-cam__cuerpo' });
      add('rect', { x: 52, y: 44, width: 56, height: 32, rx: 4, class: 'y9-cam__pantalla' });
      add('path', { d: 'M24 60 L6 60 M14 52 L6 60 L14 68', class: 'y9-cam__flecha' });
      add('path', { d: 'M136 60 L154 60 M146 52 L154 60 L146 68', class: 'y9-cam__flecha' });
    }
    return s;
  }

  // Planos simples, sin personas. Devuelven el SVG con el alfiler ya puesto.
  function plano(id, titulo) {
    const s = svg('svg', { viewBox: '0 0 640 360', class: 'y9-plano', role: 'img', 'aria-label': `Plano: ${titulo}. Un alfiler rojo dice «usted está aquí».` });
    const add = (tag, a) => s.append(svg(tag, a));
    const muro = (d) => add('path', { d, class: 'y9-plano__muro' });
    const mueble = (x, y, w, h, r = 6) => add('rect', { x, y, width: w, height: h, rx: r, class: 'y9-plano__mueble' });
    let pin = [320, 200];
    if (id === 'sala') {
      muro('M40 30 H600 V330 H470 M410 330 H40 Z');
      add('path', { d: 'M410 330 A60 60 0 0 1 470 270', class: 'y9-plano__puerta' });
      add('rect', { x: 200, y: 42, width: 240, height: 12, rx: 4, class: 'y9-plano__pizarra' });
      for (let f = 0; f < 3; f++) for (let c = 0; c < 4; c++) mueble(110 + c * 115, 110 + f * 70, 74, 34);
      pin = [262, 196];
    } else if (id === 'casa') {
      muro('M40 30 H600 V330 H40 Z M300 30 V150 M300 210 V330 M300 180 H420 M480 180 H600');
      mueble(70, 60, 120, 70, 10);
      add('rect', { x: 78, y: 66, width: 34, height: 58, rx: 6, class: 'y9-plano__almohada' });
      add('circle', { cx: 160, cy: 250, r: 40, class: 'y9-plano__mueble' });
      mueble(470, 60, 100, 40);
      mueble(360, 240, 200, 60, 20);
      pin = [180, 236];
    } else if (id === 'trabajo') {
      muro('M40 30 H600 V330 H40 Z M40 200 H180 M240 200 H260 V330');
      for (let c = 0; c < 3; c++) {
        mueble(310 + c * 96, 70, 76, 44);
        add('rect', { x: 330 + c * 96, y: 78, width: 36, height: 10, rx: 3, class: 'y9-plano__pantalla' });
      }
      mueble(330, 230, 200, 60, 16);
      add('circle', { cx: 90, cy: 80, r: 24, class: 'y9-plano__planta' });
      pin = [444, 160];
    } else if (id === 'cuarto') {
      muro('M60 30 H580 V330 H60 Z');
      add('path', { d: 'M240 30 H400', class: 'y9-plano__ventana' });
      mueble(80, 60, 130, 190, 12);
      add('rect', { x: 92, y: 70, width: 106, height: 38, rx: 8, class: 'y9-plano__almohada' });
      mueble(440, 60, 120, 50);
      add('ellipse', { cx: 330, cy: 240, rx: 90, ry: 52, class: 'y9-plano__alfombra' });
      pin = [330, 236];
    } else if (id === 'escuela') {
      muro('M40 30 H600 V160 H40 Z M200 30 V160 M360 30 V160');
      for (let c = 0; c < 3; c++) add('path', { d: `M${100 + c * 160} 160 h40`, class: 'y9-plano__puerta-recta' });
      add('rect', { x: 40, y: 190, width: 560, height: 140, rx: 18, class: 'y9-plano__patio' });
      for (const [cx, cy] of [[90, 260], [560, 250], [520, 300]]) add('circle', { cx, cy, r: 22, class: 'y9-plano__planta' });
      for (let c = 0; c < 4; c++) add('rect', { x: 250 + c * 34, y: 250, width: 30, height: 30, class: 'y9-plano__rayuela' });
      pin = [300, 270];
    } else {
      add('path', { d: 'M0 0 H640 V120 Q560 140 480 120 T320 120 T160 120 T0 120 Z', class: 'y9-plano__mar' });
      add('path', { d: 'M20 70 q30 -14 60 0 t60 0 M300 50 q30 -14 60 0 t60 0 M460 90 q30 -14 60 0 t60 0', class: 'y9-plano__ola' });
      add('rect', { x: 0, y: 120, width: 640, height: 240, class: 'y9-plano__arena' });
      add('path', { d: 'M470 230 A70 70 0 0 1 610 230 Z', class: 'y9-plano__sombrilla' });
      add('path', { d: 'M540 230 V300', class: 'y9-plano__muro' });
      add('rect', { x: 250, y: 220, width: 130, height: 60, rx: 8, class: 'y9-plano__toalla' });
      pin = [315, 250];
    }
    s.append(alfiler(pin[0], pin[1]));
    return s;
  }

  // Coordinación y jerarquía con el yo (pasos 14 y 16). Un círculo con dos palabras (coordinación) que se
  // transforma en un marco con un círculo adentro (jerarquía). Con movimiento reducido se dibujan los dos, lado a lado.
  function dibujoYo(modo) {
    // modo: 'coord' | 'jer' (estado inicial)
    const s = svg('svg', { viewBox: '0 0 720 380', class: `y9-yo y9-yo--${modo}`, role: 'img' });
    const ponerAria = (m) => s.setAttribute('aria-label', m === 'coord'
      ? `Coordinación: un solo círculo que dice YO = ${CFG.adjetivo}, unido a ${CFG.red.slice(1).join(' y ')}. ${cap(CFG.funciones.join(' y '))} pasan a todo el yo.`
      : `Jerarquía: un marco grande, YO · AQUÍ · AHORA, que contiene el pensamiento «${CFG.pensamiento}» con su red, junto a: ${CFG.otros.join(', ')}.`);
    ponerAria(modo);
    // Marco de la jerarquía
    const marco = svg('g', { class: 'y9-yo__marco' });
    marco.append(svg('rect', { x: 24, y: 24, width: 672, height: 332, rx: 34, class: 'y9-yo__marco-rect' }));
    marco.append(texto(360, 66, 'YO · AQUÍ · AHORA', 'y9-yo__marco-texto'));
    s.append(marco);
    // Red del consultante alrededor del círculo
    const nucleo = svg('g', { class: 'y9-yo__nucleo' });
    const pastilla = (x, y, txt, k = 12.5) => {
      const w = txt.length * k + 40;
      const g = svg('g', { class: 'y9-yo__nodo' });
      g.append(svg('rect', { x: x - w / 2, y: y - 22, width: w, height: 44, rx: 22 }));
      g.append(texto(x, y + 7, txt, k < 12 ? 'y9-yo__nodo-texto y9-yo__nodo-texto--chico' : 'y9-yo__nodo-texto'));
      return g;
    };
    nucleo.append(svg('path', { d: 'M250 140 L170 96 M470 140 L550 96', class: 'y9-yo__lazo' }));
    nucleo.append(pastilla(150, 84, CFG.red[1]), pastilla(570, 84, CFG.red[2]));
    nucleo.append(svg('circle', { cx: 360, cy: 196, r: 128, class: 'y9-yo__circulo' }));
    const tCoord = svg('g', { class: 'y9-yo__t-coord' });
    tCoord.append(texto(360, 192, `YO = ${CFG.adjetivo}`, CFG.adjetivo.length > 6 ? 'y9-yo__grande y9-yo__grande--largo' : 'y9-yo__grande'));
    const funcs = svg('g', { class: 'y9-yo__funciones' });
    funcs.append(texto(360, 236, CFG.funciones.join(' · '), 'y9-yo__funcion'));
    tCoord.append(funcs);
    const tJer = svg('g', { class: 'y9-yo__t-jer' });
    tJer.append(texto(360, 176, 'el pensamiento', 'y9-yo__chico'));
    tJer.append(texto(360, 222, `«${CFG.pensamiento}»`, CFG.pensamiento.length > 10 ? 'y9-yo__grande y9-yo__grande--largo' : 'y9-yo__grande'));
    nucleo.append(tCoord, tJer);
    s.append(nucleo);
    // Otros contenidos (solo en la jerarquía)
    const otros = svg('g', { class: 'y9-yo__otros' });
    [[520, 150], [520, 235], [520, 320]].forEach(([x, y], i) => {
      const g = pastilla(x, y, CFG.otros[i], 10.5);
      g.classList.add('y9-yo__otro');
      otros.append(g);
    });
    s.append(otros);
    return {
      svg: s,
      a: (m) => {
        s.classList.toggle('y9-yo--coord', m === 'coord');
        s.classList.toggle('y9-yo--jer', m === 'jer');
        ponerAria(m);
      },
    };
  }
  const cap = (s) => s.charAt(0).toUpperCase() + s.slice(1);

  // Versión chica para el paso 17: 'uno' (coordinación), 'separando' y 'dentro' (jerarquía).
  function miniYo(estadoMini, contenido) {
    const s = svg('svg', { viewBox: '0 0 260 150', class: `y9-mini y9-mini--${estadoMini}`, role: 'img' });
    if (estadoMini === 'uno') {
      s.setAttribute('aria-label', 'Coordinación: un solo círculo, yo igual a fracaso');
      s.append(svg('circle', { cx: 130, cy: 75, r: 62, class: 'y9-yo__circulo' }));
      s.append(texto(130, 70, 'YO =', 'y9-mini__t'), texto(130, 96, 'FRACASO', 'y9-mini__t'));
    } else if (estadoMini === 'separando') {
      s.setAttribute('aria-label', 'Dos círculos que empiezan a separarse: yo y el pensamiento');
      s.append(svg('circle', { cx: 100, cy: 75, r: 56, class: 'y9-mini__yo' }));
      s.append(svg('circle', { cx: 168, cy: 75, r: 50, class: 'y9-yo__circulo y9-mini__sep' }));
      s.append(texto(80, 82, 'yo', 'y9-mini__t'), texto(176, 80, contenido, 'y9-mini__t y9-mini__t--chico'));
    } else {
      s.setAttribute('aria-label', 'Jerarquía: un marco, yo aquí ahora, con el pensamiento adentro');
      s.append(svg('rect', { x: 8, y: 8, width: 244, height: 134, rx: 20, class: 'y9-yo__marco-rect' }));
      s.append(texto(130, 34, 'YO · AQUÍ · AHORA', 'y9-mini__marco'));
      s.append(svg('circle', { cx: 130, cy: 92, r: 40, class: 'y9-yo__circulo' }));
      s.append(texto(130, 98, contenido, 'y9-mini__t y9-mini__t--chico'));
    }
    return s;
  }

  // ---------- Las tres columnas (acto 2) ----------
  const COLUMNAS = [
    { id: 'c1', cabeza: 'Yo soy ___', ayuda: 'una palabra o frase corta que te describa', nombre: 'Yo como contenido', otro: 'o yo conceptualizado', define: 'Lo que digo que soy: rasgos, roles, historias.', pregunta: '¿Cómo eres?' },
    { id: 'c2', cabeza: 'Ahora mismo noto ___', ayuda: 'algo que sientes, piensas o percibes ahora', nombre: 'Yo como proceso', otro: 'o conocimiento continuo de uno mismo', define: 'Lo que noto que hago, siento o pienso, mientras ocurre.', pregunta: '¿Qué notas ahora?' },
    { id: 'c3', cabeza: '¿Desde dónde escribiste las dos anteriores?', ayuda: '', nombre: 'Yo como contexto', otro: '', define: 'El lugar desde el que se dicen las otras dos. No tiene frase propia: solo yo-aquí-ahora.', pregunta: '¿Desde dónde lo notas?' },
  ];
  const EJEMPLOS = {
    c1: ['soy profesora', 'soy ansioso', 'soy de Lima'],
    c2: ['noto hambre', 'noto que estoy cansada', 'noto el ruido del aire'],
  };
  // Respuestas que suelen aparecer en la tercera columna (paso 9) y a dónde se caen.
  const TERCERA = [
    { texto: 'Desde mi cabeza', va: 'c2', razon: 'Es algo que notas: una sensación, un lugar del cuerpo.' },
    { texto: 'Desde mi mente', va: 'c1', razon: 'Es una descripción de cómo eres: «tengo una mente».' },
    { texto: 'Desde mi conciencia', va: 'c1', razon: 'Otra descripción de cómo eres.' },
    { texto: 'Desde el observador', va: 'c1', razon: '«Soy un observador» es otra descripción.' },
    { texto: 'Desde mí', va: 'c1', razon: '«Mí» es «yo», y la pregunta era desde dónde lo dices.' },
    { texto: 'Desde aquí, ahora', va: 'alfiler', razon: 'Se queda, pero no como tarjeta: no describe nada, solo señala.' },
  ];

  function tarjeta(c) {
    return el('li', { class: `y9-tarjeta${c.razon ? ' y9-tarjeta--caida' : ''}`, 'data-id': c.id, tabindex: '0' }, el('span', { class: 'y9-tarjeta__texto', text: c.texto }), c.razon ? el('span', { class: 'y9-tarjeta__razon', text: c.razon }) : null);
  }
  function nuevaTarjeta(col, txt, extra = {}) {
    const c = { id: `t${++idTarjeta}`, texto: txt.trim().slice(0, 80), origen: col, ...extra };
    estado.cols[col].push(c);
    return c;
  }
  // Dibuja el tablero. tercera: si se ve la tercera columna. nombres: cuántas columnas ya tienen su nombre (paso 11).
  function tablero({ tercera = false, nombres = 0 } = {}) {
    const listas = {};
    const cajas = {};
    const columnas = COLUMNAS.slice(0, tercera ? 3 : 2).map((c, i) => {
      const lista = el('ul', { class: 'y9-col__lista', 'aria-label': `Tarjetas de la columna ${i + 1}` }, estado.cols[c.id].map(tarjeta));
      listas[c.id] = lista;
      const nombre = el('p', { class: `y9-col__nombre${i < nombres ? '' : ' oculto'}` }, el('strong', { text: c.nombre }), c.otro ? el('span', { text: ` (${c.otro})` }) : null);
      const caja = el(
        'section',
        { class: `y9-col y9-col--${c.id}`, 'aria-label': `Columna ${i + 1}: ${c.cabeza}` },
        el('p', { class: 'y9-col__num', text: String(i + 1) }),
        el('h3', { class: 'y9-col__cabeza', text: c.cabeza }),
        nombre,
        lista,
      );
      if (c.id === 'c3' && estado.cols.alfiler) caja.append(el('div', { class: 'y9-col__alfiler' }, alfilerSuelto('aquí · ahora', 'y9-alfiler-svg--borde')));
      cajas[c.id] = caja;
      return caja;
    });
    const nodo = el('div', { class: `y9-cols y9-cols--${tercera ? 3 : 2}` }, columnas);
    return { nodo, listas, cajas };
  }
  // La tarjeta se desliza de una columna a otra (FLIP con element.animate; sin movimiento, solo cambia de lugar).
  function deslizar(nodo, destino) {
    const a = nodo.getBoundingClientRect();
    destino.append(nodo);
    const b = nodo.getBoundingClientRect();
    if (MOVIMIENTO && nodo.animate) {
      nodo.animate([{ transform: `translate(${a.left - b.left}px, ${a.top - b.top}px)` }, { transform: 'none' }], { duration: 750, easing: 'cubic-bezier(.3,.7,.2,1)' });
    }
  }

  // ---------- Versión del alumno: guardado, bienvenida, pausa y resumen ----------
  const CLAVE_GUARDADO = 'itaca-lab09-alumno-v2';
  function guardar(paso) {
    if (!ALUMNO) return;
    try {
      localStorage.setItem(CLAVE_GUARDADO, JSON.stringify({ paso, registro: estado.registro, cols: estado.cols }));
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
  const esTarjeta = (c) => c && typeof c.id === 'string' && typeof c.texto === 'string' && c.texto.length <= 80 && (c.razon == null || typeof c.razon === 'string');
  function leerGuardado() {
    try {
      const g = JSON.parse(localStorage.getItem(CLAVE_GUARDADO));
      if (!g || !Number.isInteger(g.paso) || g.paso < 1 || g.paso >= PASOS.length || !Array.isArray(g.registro) || !g.cols) return null;
      const okReg = g.registro.every((r) => r && Number.isInteger(r.paso) && typeof r.tipo === 'string' && (r.ms == null || Number.isFinite(r.ms)));
      const okCols = ['c1', 'c2', 'c3'].every((k) => Array.isArray(g.cols[k]) && g.cols[k].every(esTarjeta));
      return okReg && okCols ? g : null;
    } catch (e) {
      return null;
    }
  }
  function limpiarTextos() {
    estado.cols = { c1: [], c2: [], c3: [] };
  }

  async function bienvenida() {
    const guardado = leerGuardado();
    const chipsB = ['Sin ayuda y sin tomar notas', 'Lo que escribes se borra al terminar', 'Tus respuestas se guardan solo en tu navegador'].map((txt) => el('span', { class: 'il-chip il-chip--open', text: txt }));
    const pasos = [
      ['Experimento', 'Preguntas para ponerte en el lugar del otro, cada vez más enredadas. Se mide cuánto tardas.'],
      ['Estaciones 1 y 2', 'A quién señala «yo» y tres maneras de decir yo: escribes dos frases sobre ti e intentas una tercera.'],
      ['Estación 3', 'El alfiler: un mapa, una línea de vida, una frase que pesa distinto según desde dónde la lees, y una escena de consulta.'],
    ].map(([titulo, txt]) => el('li', {}, el('strong', { text: titulo }), txt));
    const acciones = [];
    if (guardado) {
      const seguir = el('button', { type: 'button', class: 'il-btn il-btn--primary' }, `Seguir en el paso ${guardado.paso + 1} de ${PASOS.length}`, ico('arrow'));
      seguir.addEventListener('click', () => {
        estado.registro = guardado.registro.map((r) => ({ ...r }));
        estado.cols = { c1: guardado.cols.c1.slice(), c2: guardado.cols.c2.slice(), c3: guardado.cols.c3.slice(), alfiler: !!guardado.cols.alfiler };
        irA(guardado.paso);
      });
      acciones.push(seguir);
    }
    diapo({
      etiqueta: 'Laboratorio 09 de 09',
      titulo: 'La fábrica del yo',
      cuerpo: ['Ya lo viste en clase. Ahora lo haces tú, a tu ritmo y con **otras figuras y otros ejemplos**.'],
      extra: el('div', { class: 'bienvenida' }, el('div', { class: 'bienvenida__chips' }, chipsB), el('ol', { class: 'bienvenida__pasos' }, pasos), acciones.length ? el('div', { class: 'bienvenida__acciones' }, acciones) : null),
    });
    await esperarAvance(guardado ? '→ o espacio para empezar de nuevo' : '→ o espacio para empezar', guardado ? 'Empezar de nuevo' : 'Empezar');
    borrarGuardado();
    estado.registro = [];
    limpiarTextos();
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

  // ---------- Acto 1: preguntas de perspectiva ----------
  const NIVELES = [
    { id: 'simple', nombre: 'Simples' },
    { id: 'invertida', nombre: 'Invertidas' },
    { id: 'doble', nombre: 'Doble invertida' },
  ];
  const EJES = { 'yo-tu': 'Yo-tú', 'aqui-alli': 'Aquí-allí', 'ahora-entonces': 'Ahora-entonces' };
  // Una pregunta del protocolo. La escena ya está dibujada y NO se toca: el cambio de lugar lo hace quien responde.
  async function preguntaPerspectiva({ zonaPregunta, zonaVoto, paso, eje, nivel, pregunta, opciones, correcta, total, hecho }) {
    zonaPregunta.replaceChildren(el('p', { class: 'y9-nivel', text: nivel === 'simple' ? 'Simple' : nivel === 'invertida' ? 'Invertida' : 'Doblemente invertida' }), rt(pregunta, 'p', 'y9-pregunta'));
    reanimar(zonaPregunta, 'y9-aparece');
    const registro = { paso, tipo: 'perspectiva', eje, nivel, pregunta: pregunta.replace(/\*\*/g, ''), respuesta: null, correcta: null, d: false, ms: null };
    if (nivel === 'doble') await esperar(ALUMNO ? 0 : 400);
    const r = await votar({ zona: zonaVoto, opciones, registro, conD: true, total, hecho });
    registro.respuesta = opciones[r.i];
    registro.correcta = r.i === correcta;
    if (ALUMNO) registro.ms = Math.round(r.ms);
    estado.registro.push(registro);
    if (ALUMNO) await esperar(550);
    else await esperarAvance('→ siguiente pregunta (D si la clase se dividió)');
    manejadorTecla = null;
  }
  function pantallaPerspectiva({ etiqueta, titulo, escenaSvg, enunciado }) {
    const zonaPregunta = el('div', { class: 'y9-zona-pregunta', 'aria-live': 'polite' });
    const zonaVoto = el('div', { class: 'y9-zona-voto' });
    diapo({
      etiqueta,
      titulo,
      extra: el('div', { class: 'y9-perspectiva' }, el('div', { class: 'y9-perspectiva__escena' }, escenaSvg), rt(enunciado, 'p', 'y9-enunciado'), zonaPregunta, zonaVoto),
      clase: 'diapo--y9-ancha',
    });
    return { zonaPregunta, zonaVoto };
  }
  const registrosPerspectiva = () => estado.registro.filter((r) => r.tipo === 'perspectiva');

  // ---------- Los 20 pasos ----------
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

  const PASOS = [
    {
      parte: 'Experimento',
      nombre: 'Portada: ¿quién es el que nota que estás pensando?',
      notas: 'Deja la pregunta sin responder. Di: "Al final del lab vamos a volver a esta pregunta, y la respuesta no va a ser un \'quién\'". Une con la serie: "En el lab 03 dijimos que había una familia de marcos que dejábamos para el final. Es esta".',
      async ejecutar() {
        if (ALUMNO) return bienvenida();
        diapo({
          etiqueta: 'Laboratorio 09',
          titulo: 'La fábrica del yo',
          cuerpo: ['¿Quién es el que nota que estás pensando?'],
          extra: el('div', { class: 'y9-portada' }, ['yo', 'aquí', 'ahora'].map((p, i) => el('span', { class: `y9-portada__palabra y9-portada__palabra--${i + 1}`, text: p }))),
          clase: 'diapo--portada',
        });
        await esperarAvance('→ empezar', 'Empezar');
      },
    },
    {
      parte: 'Experimento',
      nombre: t('Pregunta a la clase: Leo dice «yo», ustedes dicen «yo»', 'Piénsalo: alguien dice «yo», tú dices «yo»'),
      notas: 'Di en voz alta: "Yo estoy aquí, ahora". Pide que cada uno lo repita en voz alta. Marca lo que dice la mayoría. Compáralo con «mesa» o «limón», que se aprenden señalando un objeto. «Yo» no: si un niño aprendiera «yo» señalando a la mamá cuando ella dice «yo», llamaría «yo» a la mamá.',
      async ejecutar() {
        const zona = el('div', { class: 'y9-zona-voto' });
        const rotulo = el('div', { class: 'y9-rotulo oculto' });
        diapo({
          etiqueta: t('Pregunta a la clase', 'Antes de seguir, piénsalo'),
          titulo: t('Cuando yo dije «yo» y cuando ustedes dijeron «yo», ¿hablábamos de la misma persona?', 'Cuando alguien dice «yo» y cuando tú dices «yo», ¿hablan de la misma persona?'),
          cuerpo: [t('«Yo estoy aquí, ahora.» Díganlo en voz alta, cada uno.', 'Di en voz alta: «Yo estoy aquí, ahora».')],
          extra: [zona, rotulo],
        });
        const r = await votar({ zona, opciones: ['Sí', 'No', 'Depende de quién lo dice'] });
        estado.registro.push({ paso: actual + 1, tipo: 'voto', respuesta: ['Sí', 'No', 'Depende de quién lo dice'][r.i] });
        await rotar(rotulo, [
          'La palabra fue la misma. **La persona, no.**',
          '«Yo», «aquí» y «ahora» no nombran a nadie ni a ningún lugar fijo. **Señalan desde dónde se habla.**',
          el('div', { class: 'y9-nombre' }, el('span', { class: 'y9-nombre__rotulo', text: 'El nombre' }), el('strong', { text: 'Marcos deícticos' }), el('span', { class: 'y9-nombre__nota', text: 'del griego deiktikós, «que señala»' })),
        ]);
        await esperarAvance();
      },
    },
    {
      parte: 'Experimento',
      nombre: 'Yo-tú: simple e invertida',
      fase: 'perspectiva',
      notas: 'Después de cada pregunta marca la mayoría (1 o 2) y, si la clase dudó o se dividió, pulsa D. En la invertida las figuras NO se mueven: la clase tiene que hacer el cambio de lugar sin ayuda visual. Es justo lo que mide el protocolo.',
      async ejecutar() {
        // Instrucción explícita antes del juego (16 dic 2026: nada misterioso).
        diapo({
          etiqueta: 'El juego de perspectiva',
          titulo: 'Cómo se juega',
          cuerpo: [
            t('En las frases, **«yo» es Leo** y **«tú» es cada uno de ustedes**.', 'En las frases, **«yo» es quien habla en la pantalla** y **«tú» eres tú**.'),
            'Primero vienen preguntas **simples**: se responden tal como está la escena.',
            'Después, preguntas **invertidas**: piden imaginar que cambiamos de lugar («si yo fuera tú…») y responder desde ese otro lugar.',
            t('Respondan rápido: vamos a ver en cuáles dudan.', 'Responde rápido: se mide cuánto tardas en cada una.'),
          ],
          clase: 'diapo--pregunta',
        });
        await esperarAvance('→ empezar');
        const z = pantallaPerspectiva({ etiqueta: 'Yo-tú', titulo: '', escenaSvg: escenaObjetos(), enunciado: `Yo tengo ${CFG.yo.nombre} y tú tienes ${CFG.tu.nombre}.` });
        const op = [CFG.yo.opcion, CFG.tu.opcion];
        await preguntaPerspectiva({ ...z, paso: actual + 1, eje: 'yo-tu', nivel: 'simple', pregunta: '¿Qué tengo **yo**?', opciones: op, correcta: 0, total: 2, hecho: 0 });
        await preguntaPerspectiva({ ...z, paso: actual + 1, eje: 'yo-tu', nivel: 'invertida', pregunta: '**Si yo fuera tú y tú fueras yo**, ¿qué tendría yo?', opciones: op, correcta: 1, total: 2, hecho: 1 });
        if (ALUMNO) await esperarAvance();
      },
    },
    {
      parte: 'Experimento',
      nombre: 'Aquí-allí: simple e invertida',
      fase: 'perspectiva',
      notas: 'Mayoría y D, como en el paso anterior. Las figuras siguen quietas en la invertida.',
      async ejecutar() {
        const z = pantallaPerspectiva({ etiqueta: 'Aquí-allí', titulo: '', escenaSvg: escenaAsientos(), enunciado: `Yo estoy sentado aquí, en ${CFG.aqui.nombre}. Tú estás sentado allí, en ${CFG.alli.nombre}.` });
        const op = [CFG.aqui.opcion, CFG.alli.opcion];
        await preguntaPerspectiva({ ...z, paso: actual + 1, eje: 'aqui-alli', nivel: 'simple', pregunta: '¿Dónde estás **tú** sentado?', opciones: op, correcta: 1, total: 2, hecho: 0 });
        await preguntaPerspectiva({ ...z, paso: actual + 1, eje: 'aqui-alli', nivel: 'invertida', pregunta: '**Si aquí fuera allí y allí fuera aquí**, ¿dónde estarías tú sentado?', opciones: op, correcta: 0, total: 2, hecho: 1 });
        if (ALUMNO) await esperarAvance();
      },
    },
    {
      parte: 'Experimento',
      nombre: 'Ahora-entonces, y la doble inversión',
      fase: 'perspectiva',
      notas: 'Mayoría y D. En la doble inversión deja unos segundos más antes de pedir la respuesta. Casi siempre la clase se divide o tarda: no corrijas enseguida, pide que dos personas que respondieron distinto expliquen cómo llegaron. Se oye a la gente "moverse" de lugar en voz alta. (Respuesta: el asiento de aquí, porque las dos inversiones se anulan. [verificar: redacción exacta en McHugh et al., 2004])',
      async ejecutar() {
        let z = pantallaPerspectiva({ etiqueta: 'Ahora-entonces', titulo: '', escenaSvg: escenaMomentos(), enunciado: `${CFG.ayer.texto}. ${CFG.hoy.texto}.` });
        const op = [CFG.ayer.opcion, CFG.hoy.opcion];
        await preguntaPerspectiva({ ...z, paso: actual + 1, eje: 'ahora-entonces', nivel: 'simple', pregunta: '¿Qué estoy haciendo **ahora**?', opciones: op, correcta: 1, total: 3, hecho: 0 });
        await preguntaPerspectiva({ ...z, paso: actual + 1, eje: 'ahora-entonces', nivel: 'invertida', pregunta: '**Si ahora fuera entonces y entonces fuera ahora**, ¿qué estaría haciendo ahora?', opciones: op, correcta: 0, total: 3, hecho: 1 });
        z = pantallaPerspectiva({ etiqueta: 'La doble inversión', titulo: '', escenaSvg: escenaAsientos(), enunciado: `Vuelven ${CFG.asiento === 'banco' ? 'los bancos' : 'las sillas'}. Yo estoy sentado aquí, en ${CFG.aqui.nombre}. Tú estás sentado allí, en ${CFG.alli.nombre}.` });
        await preguntaPerspectiva({ ...z, paso: actual + 1, eje: 'yo-tu + aqui-alli', nivel: 'doble', pregunta: '**Si yo fuera tú y tú fueras yo, y si aquí fuera allí y allí fuera aquí**, ¿dónde estaría yo sentado?', opciones: [CFG.aqui.opcion, CFG.alli.opcion], correcta: 0, total: 3, hecho: 2 });
        if (ALUMNO) await esperarAvance();
      },
    },
    {
      parte: 'Experimento',
      nombre: 'Resultados: lo que cuesta es cambiar de lugar',
      notas: 'Patrón esperado: simples sin división; invertidas con alguna duda; doble invertida con la clase dividida. Si la clase no se dividió en nada, también sirve: "Para ustedes es fácil porque llevan treinta años practicando. Un niño de cinco años, no". Y una pregunta extra en voz alta a un alumno concreto: "Si yo fuera tú, y ahora fuera ayer, ¿qué estaría haciendo yo?". [verificar: resultado exacto por edades en McHugh et al., 2004]',
      async ejecutar() {
        const regs = registrosPerspectiva();
        const buscar = (eje, nivel) => regs.find((r) => r.nivel === nivel && (nivel === 'doble' || r.eje === eje));
        let resultado;
        if (ALUMNO) {
          const medias = NIVELES.map((n) => {
            const xs = regs.filter((r) => r.nivel === n.id && Number.isFinite(r.ms)).map((r) => r.ms);
            return { ...n, ms: xs.length ? xs.reduce((a, b) => a + b, 0) / xs.length : null };
          });
          const max = Math.max(1, ...medias.map((m) => m.ms || 0));
          resultado = el(
            'div',
            { class: 'y9-barras', role: 'img', 'aria-label': `Tiempo promedio: ${medias.map((m) => `${m.nombre.toLowerCase()} ${m.ms == null ? 'sin datos' : segundos(m.ms)}`).join(', ')}` },
            medias.map((m) => {
              const relleno = el('span', { class: 'y9-barra__relleno' });
              relleno.style.setProperty('--y9-valor', String(m.ms == null ? 0 : m.ms / max));
              return el('div', { class: 'y9-barra' }, el('span', { class: 'y9-barra__nombre', text: m.nombre }), el('span', { class: 'y9-barra__pista' }, relleno), el('span', { class: 'y9-barra__valor', text: m.ms == null ? '—' : segundos(m.ms) }));
            }),
          );
        } else {
          const celda = (eje, nivel) => {
            const r = buscar(eje, nivel);
            return el(
              'td',
              { class: r ? (r.correcta ? 'y9-celda y9-celda--ok' : 'y9-celda y9-celda--otra') : 'y9-celda' },
              el('span', { class: 'y9-celda__eje', text: nivel === 'doble' ? 'Yo-tú y aquí-allí' : EJES[eje] }),
              el('span', { class: 'y9-celda__resp', text: r ? r.respuesta : 'sin marcar' }),
              r ? el('span', { class: 'y9-celda__marca', text: r.correcta ? 'la correcta' : 'otra respuesta' }) : null,
              r && r.d ? el('span', { class: 'y9-celda__d', text: 'se dividió' }) : null,
            );
          };
          resultado = el(
            'table',
            { class: 'y9-tabla' },
            el('caption', { class: 'y9-oculto-visual', text: 'Respuesta de la mayoría en cada pregunta' }),
            el('tbody', {}, NIVELES.map((n) => el('tr', {}, el('th', { scope: 'row', text: n.nombre }), n.id === 'doble' ? celda('', 'doble') : Object.keys(EJES).map((e) => celda(e, n.id))))),
          );
        }
        const rotulo = el('div', { class: 'y9-rotulo oculto' });
        diapo({
          etiqueta: 'Resultados',
          titulo: 'Lo que cuesta es cambiar de lugar',
          cuerpo: ALUMNO ? ['Tiempo promedio de tu respuesta en cada tipo de pregunta. **¿Tardaste más en las invertidas?**'] : [],
          extra: [resultado, rotulo],
          clase: 'diapo--y9-ancha',
        });
        await rotar(rotulo, [
          'Las simples salieron solas.',
          'Las invertidas pidieron ponerse en otro lugar. La doble, dos veces.',
          'En ninguna pregunta importaba **qué** había en la escena. Importaba **desde dónde** la miraban.',
          'En los estudios con niños, las invertidas y las dobles se responden bien más tarde que las simples, y siguen costando más a los adultos (McHugh et al., 2004).',
          el('div', { class: 'y9-nombre' }, el('span', { class: 'y9-nombre__rotulo', text: 'El nombre' }), el('strong', { text: 'Toma de perspectiva' }), el('span', { class: 'y9-nombre__nota', text: 'responder desde otro yo, otro aquí u otro ahora' })),
          el('p', { class: 'y9-cifra' }, el('strong', { text: '3' }), ' palabras · ', el('strong', { text: 'millones' }), ' de dueños · siempre el mismo lugar: ', el('strong', { text: 'desde donde se habla' })),
        ]);
        await esperarAvance('→ en resumen');
        await cierreTres({
          titulo: 'Lo que acaba de pasar',
          hiciste: t('Respondieron preguntas sobre una escena desde su lugar y desde otros: yo-tú, aquí-allí y ahora-entonces, primero simples, después invertidas y al final una doble.', 'Respondiste preguntas sobre una escena desde tu lugar y desde otros: yo-tú, aquí-allí y ahora-entonces, primero simples, después invertidas y al final una doble.'),
          significa: 'Lo que hacía difícil una pregunta no era **qué** había en la escena, sino **desde dónde** se miraba. Yo, tú, aquí, allí, ahora y entonces son **marcos deícticos**: solo se entienden desde quien habla. Responder desde otro lugar es **toma de perspectiva**.',
          responde: '¿Cómo aprendemos a decir «yo», si «yo» señala a otra persona cada vez que otro lo dice? Aprendiendo a responder desde un lugar. Las estaciones muestran cómo de ahí sale el yo: como contenido, como proceso y como contexto.',
        });
        await esperarAvance();
      },
    },
    {
      parte: 'Estación 1 · La palabra que señala',
      nombre: 'Cómo aprende un niño a decir «yo»',
      notas: 'La respuesta correcta cambia según quién pregunta: cuando el adulto dice «yo», el niño tiene que responder «tú». Eso no se aprende con un ejemplo: se aprende con muchos, en las dos direcciones, como la clave «es» del lab 02 (Barnes-Holmes, Hayes y Dymond, 2001).',
      async ejecutar() {
        const s = svg('svg', { viewBox: '0 0 420 270', class: 'y9-escena y9-escena--nino', role: 'img', 'aria-label': 'Un adulto y un niño, frente a frente' });
        s.append(svg('line', { x1: 10, y1: 240, x2: 410, y2: 240, class: 'esc-suelo' }));
        s.append(entra('izq', persona(110, 240, 26, 104, 'papa'), rotuloFig(110, 266, 'Adulto')));
        s.append(entra('der', persona(310, 240, 19, 60, 'nico'), rotuloFig(310, 266, 'Niño')));
        const caja = el('div', { class: 'dialogo y9-dialogo' });
        const final = el('div', { class: 'y9-rotulo oculto' });
        diapo({ etiqueta: 'Cómo se aprende', titulo: 'Cómo aprende un niño a decir «yo»', extra: [el('div', { class: 'nino y9-nino' }, s, caja), final], clase: 'diapo--nino diapo--y9-ancha' });
        const PARES = [
          ['¿Qué estás haciendo **tú**?', '**Yo** estoy jugando.'],
          ['¿Y qué estoy haciendo **yo**?', '**Tú** estás cocinando.'],
          ['¿Dónde estabas **ayer**?', '**Allí**, en la casa de la abuela.'],
          ['¿Y dónde estás **ahora**?', '**Aquí**, contigo.'],
        ];
        const linea = (quien, txt) => el('p', { class: `dialogo__linea dialogo__linea--${quien === 'Adulto' ? 'papa' : 'nico'}` }, el('span', { class: 'dialogo__quien', text: quien }), rt(txt, 'span', 'dialogo__texto'));
        for (const [a, n] of PARES) {
          await esperarAvance('→ siguiente pregunta del adulto');
          const la = linea('Adulto', a);
          const ln = linea('Niño', n);
          ln.classList.add('y9-dialogo__resp');
          caja.append(la, ln);
          if (caja.children.length > 4) caja.firstElementChild.remove(), caja.firstElementChild.remove();
        }
        await rotar(final, ['Miles de preguntas como estas. Lo que cambia es la respuesta. Lo que se aprende es **desde dónde** se responde.']);
        await esperarAvance();
      },
    },
    {
      parte: 'Estación 1 · La palabra que señala',
      nombre: '¿A quién señala?',
      notas: 'Misma escena del niño y el adulto, ahora al revés: la clase dice a quién señala cada palabra según quién la dice. La palabra no cambia; cambia a quién señala.',
      async ejecutar() {
        const ITEMS = [
          { quien: 'El adulto', dice: '«**Yo** estoy cocinando.»', palabra: 'yo', va: 0 },
          { quien: 'El adulto', dice: '«**Tú** estás jugando.»', palabra: 'tú', va: 1 },
          { quien: 'El niño', dice: '«**Yo** estoy jugando.»', palabra: 'yo', va: 1 },
          { quien: 'El niño', dice: '«La abuela está **allí**, en su casa.»', palabra: 'allí', va: 2 },
        ];
        const OPS = ['Al adulto', 'Al niño', 'A un lugar lejos de quien habla'];
        const zonaFrase = el('div', { class: 'y9-zona-pregunta', 'aria-live': 'polite' });
        const zona = el('div', { class: 'y9-zona-voto' });
        const resp = el('div', { class: 'y9-respuesta', 'aria-live': 'polite' });
        const rotulo = el('div', { class: 'y9-rotulo oculto' });
        diapo({ etiqueta: t('Pregunta a la clase', 'Antes de seguir, piénsalo'), titulo: '¿A quién señala la palabra?', extra: [zonaFrase, zona, resp, rotulo] });
        for (let i = 0; i < ITEMS.length; i++) {
          const it = ITEMS[i];
          zonaFrase.replaceChildren(el('p', { class: 'y9-pista-col', text: `${it.quien} dice:` }), rt(it.dice, 'p', 'y9-pregunta y9-pregunta--frase'), el('p', { class: 'y9-pista-col', text: `¿A quién o a dónde señala «${it.palabra}»?` }));
          reanimar(zonaFrase, 'y9-aparece');
          resp.replaceChildren();
          const r = await votar({ zona, opciones: OPS, total: ITEMS.length, hecho: i });
          estado.registro.push({ paso: actual + 1, tipo: 'senala', frase: it.dice.replace(/\*\*/g, ''), respuesta: OPS[r.i], correcta: r.i === it.va });
          if (!ALUMNO) await esperarAvance('→ ver a quién señala');
          resp.replaceChildren(rt(`Señala ${OPS[it.va].toLowerCase()}: «${it.palabra}» depende de **quién habla y desde dónde**.`, 'p', 'y9-respuesta__texto'));
          reanimar(resp, 'y9-aparece');
          await esperarAvance(i < ITEMS.length - 1 ? '→ la siguiente frase' : '→ seguir');
        }
        zonaFrase.replaceChildren();
        zona.replaceChildren();
        resp.replaceChildren();
        rotulo.replaceChildren(rt('La palabra fue la misma. **Lo que señalaba cambió con quien hablaba.** Eso es un marco deíctico.', 'p', 'y9-rotulo__texto y9-rotulo__texto--grande'));
        rotulo.classList.remove('oculto');
        reanimar(rotulo, 'y9-aparece');
        await esperarAvance();
      },
    },
    {
      parte: 'Estación 2 · Tres maneras de decir yo',
      nombre: t('Dos frases sobre ustedes', 'Dos frases sobre ti'),
      fase: 'columnas',
      notas: 'Cada alumno completa las dos frases en papel o en el teléfono. Pide cuatro o cinco respuestas en voz alta y escríbelas (Enter) o elígelas de los ejemplos. Si alguien no quiere decir lo suyo, sirve cualquier ejemplo. Lo que hace falta es que las dos columnas tengan cosas distintas: rasgos y roles en la primera; eventos del momento en la segunda.',
      async ejecutar() {
        const tab = tablero();
        for (const c of COLUMNAS.slice(0, 2)) {
          const entrada = el('input', { type: 'text', class: 'y9-entrada', maxlength: '60', 'aria-label': `${c.cabeza.replace(' ___', '')}…`, placeholder: ALUMNO ? c.ayuda : 'Escribe y pulsa Enter' });
          const agregar = el('button', { type: 'button', class: 'y9-agregar', 'aria-label': 'Añadir' }, ico('plus'));
          const form = el('form', { class: 'y9-form' }, entrada, agregar);
          const poner = (txt) => {
            if (!txt.trim()) return;
            const tj = tarjeta(nuevaTarjeta(c.id, txt));
            tj.classList.add('y9-aparece');
            tab.listas[c.id].append(tj);
          };
          form.addEventListener('submit', (e) => {
            e.preventDefault();
            poner(entrada.value);
            entrada.value = '';
          });
          agregar.addEventListener('click', (e) => {
            e.preventDefault();
            poner(entrada.value);
            entrada.value = '';
            entrada.focus();
          });
          tab.cajas[c.id].append(form);
          if (!ALUMNO) {
            tab.cajas[c.id].append(el('div', { class: 'y9-ejemplos' }, EJEMPLOS[c.id].map((ej) => {
              const b = el('button', { type: 'button', class: 'y9-ejemplo', text: ej });
              b.addEventListener('click', (e) => {
                soltarFoco(e);
                poner(ej);
                b.disabled = true;
              });
              return b;
            })));
          }
        }
        diapo({
          etiqueta: t('Escriban en un papel', 'Escribe'),
          titulo: t('Dos frases sobre ustedes', 'Dos frases sobre ti'),
          cuerpo: [t('Completen las dos frases. Después díganlas en voz alta.', 'Completa las dos frases. Una o varias, cortas.')],
          extra: tab.nodo,
          clase: 'diapo--y9-ancha diapo--y9-cols',
        });
        await esperarAvance(t('→ cuando las columnas tengan algunas frases', '→ cuando termines'));
      },
    },
    {
      parte: 'Estación 2 · Tres maneras de decir yo',
      nombre: 'La tercera columna',
      fase: 'tercera',
      notas: 'Este es el momento clave del laboratorio. No lo apures. Pide que escriban algo en la tercera columna y lo digan en voz alta; elige de la lista lo que más se parezca. Cada tarjeta se cae a las otras columnas a los dos segundos. Si alguien se frustra ("¿entonces qué va ahí?"), mejor: esa frustración es lo que hay que entender. "Desde aquí, ahora" no describe nada: solo señala.',
      async ejecutar() {
        estado.cols.c1 = estado.cols.c1.filter((c) => c.origen !== 'c3');
        estado.cols.c2 = estado.cols.c2.filter((c) => c.origen !== 'c3');
        estado.cols.c3 = [];
        estado.cols.alfiler = false;
        const tab = tablero({ tercera: true });
        const final = el('div', { class: 'y9-rotulo oculto' });
        const caja3 = tab.cajas.c3;
        const ponerAlfiler = () => {
          if (estado.cols.alfiler) return;
          estado.cols.alfiler = true;
          caja3.append(el('div', { class: 'y9-col__alfiler' }, alfilerSuelto('aquí · ahora', 'y9-alfiler-svg--borde')));
        };
        // Una tarjeta aparece en la tercera columna y, a los dos segundos, se cae a otra (o se queda como alfiler).
        async function caer(txt, va, razon) {
          const c = { id: `t${++idTarjeta}`, texto: txt.trim().slice(0, 80), origen: 'c3' };
          const nodo = tarjeta(c);
          nodo.classList.add('y9-aparece', 'y9-tarjeta--nueva');
          tab.listas.c3.append(nodo);
          await esperar(2000);
          if (va === 'alfiler') {
            nodo.classList.add('y9-tarjeta--alfiler');
            ponerAlfiler();
            nodo.append(el('span', { class: 'y9-tarjeta__razon', text: razon }));
            await esperar(1600);
            nodo.remove();
            return;
          }
          c.razon = razon;
          estado.cols[va].push(c);
          nodo.classList.remove('y9-tarjeta--nueva');
          nodo.classList.add('y9-tarjeta--caida');
          nodo.append(el('span', { class: 'y9-tarjeta__razon', text: razon }));
          deslizar(nodo, tab.listas[va]);
        }
        if (ALUMNO) {
          const area = el('textarea', { class: 'y9-entrada y9-entrada--area', rows: '2', maxlength: '80', 'aria-label': '¿Desde dónde escribiste las dos anteriores?', placeholder: 'Escribe aquí y envía' });
          const enviar = el('button', { type: 'submit', class: 'il-btn il-btn--primary il-btn--sm' }, 'Enviar');
          const form = el('form', { class: 'y9-form y9-form--area' }, area, enviar);
          const aviso = el('p', { class: 'y9-aviso', 'aria-live': 'polite' });
          form.addEventListener('submit', (e) => {
            e.preventDefault();
            const txt = area.value.trim();
            if (!txt) return;
            area.value = '';
            const n = sinAcentos(txt);
            const esAlfiler = /\baqui\b/.test(n) && /\bahora\b/.test(n);
            estado.registro.push({ paso: actual + 1, tipo: 'tercera', alfiler: esAlfiler });
            aviso.textContent = '';
            silencio(caer(txt, esAlfiler ? 'alfiler' : 'c1', esAlfiler ? 'Eso no describe nada: solo señala desde dónde.' : 'Es una descripción: va con la columna 1.').then(() => {
              aviso.textContent = esAlfiler ? 'Fíjate: «aquí» y «ahora» no dicen nada sobre ti. Solo señalan.' : 'Lo que escribiste es una descripción: va con el yo como contenido. ¿Se puede escribir algo ahí que no sea otra descripción u otra cosa que notas?';
            }));
          });
          area.addEventListener('keydown', (e) => {
            if (e.key === 'Enter' && !e.shiftKey) {
              e.preventDefault();
              form.requestSubmit();
            }
          });
          caja3.append(form);
          diapo({ etiqueta: 'La tercera columna', titulo: 'Ahora intenta escribir la tercera', extra: [tab.nodo, aviso, final], clase: 'diapo--y9-ancha diapo--y9-cols' });
          await esperarAvance('→ cuando hayas probado', 'Seguir');
        } else {
          const lista = el('div', { class: 'y9-ejemplos y9-ejemplos--tercera' }, TERCERA.map((r) => {
            const b = el('button', { type: 'button', class: 'y9-ejemplo', text: `«${r.texto}»` });
            b.addEventListener('click', (e) => {
              soltarFoco(e);
              b.disabled = true;
              estado.registro.push({ paso: actual + 1, tipo: 'tercera', respuesta: r.texto });
              silencio(caer(r.texto, r.va, r.razon));
            });
            return b;
          }));
          caja3.append(lista);
          diapo({ etiqueta: 'La tercera columna', titulo: 'Intenten llenarla', extra: [tab.nodo, final], clase: 'diapo--y9-ancha diapo--y9-cols' });
          await esperarAvance('→ cuando la clase haya probado', 'Seguir');
        }
        await rotar(final, ['Todo lo que escriben ahí se vuelve **otra cosa que notan** o **otra cosa que son**. La tercera columna no se llena con un contenido.'].map((x) => (ALUMNO ? x.replace('escriben', 'escribes').replace('notan', 'notas').replace('son**', 'eres**') : x)));
        await esperarAvance();
      },
    },
    {
      parte: 'Estación 2 · Tres maneras de decir yo',
      nombre: 'Tres preguntas desde el mismo lugar',
      notas: 'Puente entre el acto 1 y los tres nombres. El alfiler es el mismo yo-aquí-ahora del juego de perspectiva. Cambia hacia dónde se mira: a una etiqueta (contenido), a lo que pasa ahora (proceso) o a ningún lado, porque es desde donde se mira (contexto). Lectura didáctica de McHugh, Stewart y Almada (2019) [verificar]. La cámara: quien la sostiene nunca sale en su propia foto; si intenta fotografiarse, sale otra foto.',
      async ejecutar() {
        const FILAS = [
          { preg: '¿Cómo eres?', resp: '«Soy profesora»', mira: 'Mira hacia una **etiqueta**: resume muchos momentos y lugares en una frase.', cam: 'carnet', pie: 'Una foto de carnet' },
          { preg: '¿Qué notas ahora?', resp: '«Ahora noto hambre»', mira: 'Mira hacia **lo que pasa aquí y ahora**, mientras pasa.', cam: 'vivo', pie: 'Un video en vivo' },
          { preg: '¿Desde dónde lo notas?', resp: '(no hay frase)', mira: 'No mira hacia nada: **es desde donde se mira**.', cam: 'quien', pie: 'Quien sostiene la cámara: nunca sale en su foto' },
        ];
        const filas = FILAS.map((f) => el(
          'div',
          { class: 'y9-puente__fila oculto' },
          el('div', { class: 'y9-puente__dibujo' }, camara(f.cam), el('span', { class: 'y9-puente__pie', text: f.pie })),
          el('div', { class: 'y9-puente__texto' }, el('p', { class: 'y9-puente__preg', text: f.preg }), el('p', { class: 'y9-puente__resp', text: f.resp }), rt(f.mira, 'p', 'y9-puente__mira')),
        ));
        const rotulo = el('div', { class: 'y9-rotulo oculto' });
        const pin = el('div', { class: 'y9-puente__pin' }, alfilerSuelto('yo · aquí · ahora'), el('p', { class: 'y9-puente__pin-texto', text: t('El mismo punto del juego de perspectiva', 'El mismo punto del juego de perspectiva') }));
        diapo({ etiqueta: 'Tres maneras de decir yo', titulo: 'Tres preguntas desde el mismo lugar', extra: [el('div', { class: 'y9-puente' }, pin, el('div', { class: 'y9-puente__filas' }, filas)), rotulo], clase: 'diapo--y9-ancha' });
        for (const f of filas) {
          await esperarAvance('→ la siguiente pregunta');
          f.classList.remove('oculto');
          reanimar(f, 'y9-aparece');
        }
        await rotar(rotulo, ['Los tres dicen «yo» y salen del **mismo alfiler**. Cambia hacia dónde mira: a una etiqueta, a lo que pasa ahora, o a ningún lado, porque es desde donde se mira.']);
        await esperarAvance(t('→ los tres nombres', '→ los tres nombres'));
      },
    },
    {
      parte: 'Estación 2 · Tres maneras de decir yo',
      nombre: 'Los tres nombres',
      notas: 'Son tres cosas que se hacen, no tres partes de una persona: selfing, hacer yo, como verbo (Olaz y Polk, 2021). Los dos aprendizajes de la diapositiva: la columna 2 necesita tactar bien la propia experiencia ("estoy mal, pero no sé por qué" es un tacto pobre), y la columna 3 necesita los deícticos del acto 1 (McHugh, Stewart y Almada, 2019).',
      async ejecutar() {
        for (const k of ['c1', 'c2']) if (!estado.cols[k].length) EJEMPLOS[k].slice(0, 2).forEach((ej) => nuevaTarjeta(k, ej));
        const tab = tablero({ tercera: true, nombres: 0 });
        const defs = COLUMNAS.map((c) => el('p', { class: 'y9-col__define oculto' }, el('span', { class: 'y9-col__preg', text: c.pregunta }), c.define));
        COLUMNAS.forEach((c, i) => tab.cajas[c.id].insertBefore(defs[i], tab.listas[c.id]));
        const marco = diapo({ etiqueta: 'Tres maneras de decir yo', titulo: 'Los tres nombres', extra: tab.nodo, clase: 'diapo--y9-ancha diapo--y9-cols' });
        for (let i = 0; i < 3; i++) {
          await esperarAvance('→ el siguiente nombre');
          tab.cajas[COLUMNAS[i].id].querySelector('.y9-col__nombre').classList.remove('oculto');
          defs[i].classList.remove('oculto');
          reanimar(tab.cajas[COLUMNAS[i].id], 'y9-col--nombrada');
        }
        await esperarAvance('→ el dibujo «yo notando»');
        // Las tarjetas de las columnas 1 y 2 vuelan a un anillo; el centro queda con el alfiler.
        const antes = new Map();
        lienzo.querySelectorAll('.y9-tarjeta').forEach((n) => antes.set(n.dataset.id, n.getBoundingClientRect()));
        const CATEGORIAS = ['acciones', 'recuerdos', 'imágenes', 'sensaciones', 'emociones', 'pensamientos'];
        const tarjetas = [...estado.cols.c1, ...estado.cols.c2].slice(0, 6);
        const anillo = el('div', { class: 'y9-anillo', role: 'img', 'aria-label': `En el centro, «yo notando», con el alfiler. Alrededor: ${CATEGORIAS.join(', ')}, y lo que se escribió: ${tarjetas.map((c) => c.texto).join(', ')}.` });
        anillo.append(svg('svg', { viewBox: '0 0 100 60', class: 'y9-anillo__fondo', 'aria-hidden': 'true', preserveAspectRatio: 'none' }));
        anillo.firstChild.append(svg('ellipse', { cx: 50, cy: 30, rx: 40, ry: 24 }));
        const huecos = 12;
        for (let k = 0; k < huecos; k++) {
          const ang = -Math.PI / 2 + (k * 2 * Math.PI) / huecos;
          const item = k % 2 === 0 ? el('span', { class: 'y9-anillo__cat', text: CATEGORIAS[k / 2] }) : tarjetas[(k - 1) / 2] ? el('span', { class: 'y9-anillo__tarjeta', 'data-id': tarjetas[(k - 1) / 2].id, text: tarjetas[(k - 1) / 2].texto }) : null;
          if (!item) continue;
          item.style.left = `${50 + 40 * Math.cos(ang)}%`;
          item.style.top = `${50 + 40 * Math.sin(ang)}%`;
          anillo.append(item);
        }
        anillo.append(el('div', { class: 'y9-anillo__centro' }, alfilerSuelto(''), el('strong', { text: 'Yo notando' }), el('span', { text: 'yo · aquí · ahora' })));
        marco.querySelector('.y9-cols').replaceWith(anillo);
        if (MOVIMIENTO) {
          anillo.querySelectorAll('.y9-anillo__tarjeta').forEach((n) => {
            const a = antes.get(n.dataset.id);
            if (!a || !n.animate) return;
            const b = n.getBoundingClientRect();
            n.animate([{ transform: `translate(calc(-50% + ${a.left - b.left}px), calc(-50% + ${a.top - b.top}px))` }, { transform: 'translate(-50%, -50%)' }], { duration: 900, easing: 'cubic-bezier(.3,.7,.2,1)' });
          });
        }
        await esperarAvance();
      },
    },
    {
      parte: 'Estación 2 · Tres maneras de decir yo',
      nombre: t('Pregunta a la clase: ¿en qué columna va?', 'Piénsalo: ¿en qué columna va?'),
      notas: 'La frase 3 es la trampa. Muchos la ponen en "contexto". Es el error más común en clínica y en la formación en ACT: convertir el yo como contexto en una identidad nueva ("soy el observador"), que es otro contenido más, y que se puede defender igual que "soy inútil".',
      async ejecutar() {
        const FRASES = [
          { txt: 'Soy una persona ansiosa.', va: 0, por: 'Es una descripción de cómo soy.' },
          { txt: 'Ahora noto que se me acelera el corazón.', va: 1, por: 'Es algo que noto mientras ocurre.' },
          { txt: 'Soy alguien que observa sus pensamientos.', va: 0, por: 'Es una descripción de cómo soy, aunque hable de observar.' },
          { txt: 'Hace un momento apareció el pensamiento «no voy a poder», y lo noto.', va: 1, por: 'Es algo que noto mientras ocurre.' },
        ];
        const OPS = ['Contenido', 'Proceso', 'Contexto'];
        const zonaFrase = el('div', { class: 'y9-zona-pregunta', 'aria-live': 'polite' });
        const zona = el('div', { class: 'y9-zona-voto' });
        const resp = el('div', { class: 'y9-respuesta', 'aria-live': 'polite' });
        const rotulo = el('div', { class: 'y9-rotulo oculto' });
        diapo({ etiqueta: t('Pregunta a la clase', 'Antes de seguir, piénsalo'), titulo: '¿En qué columna va?', extra: [el('p', { class: 'y9-pista-col', text: 'Pista: ¿responde a «cómo eres», a «qué notas ahora» o a «desde dónde»?' }), zonaFrase, zona, resp, rotulo] });
        for (let i = 0; i < FRASES.length; i++) {
          const f = FRASES[i];
          zonaFrase.replaceChildren(el('p', { class: 'y9-pregunta y9-pregunta--frase', text: `«${f.txt}»` }));
          reanimar(zonaFrase, 'y9-aparece');
          resp.replaceChildren();
          const r = await votar({ zona, opciones: OPS, total: FRASES.length, hecho: i });
          estado.registro.push({ paso: actual + 1, tipo: 'columna', frase: f.txt, respuesta: OPS[r.i], correcta: r.i === f.va });
          if (!ALUMNO) await esperarAvance('→ ver en qué columna va');
          resp.replaceChildren(el('p', { class: 'y9-respuesta__texto' }, 'Va con el ', el('strong', { text: `yo como ${OPS[f.va].toLowerCase()}` }), `. ${f.por}`));
          reanimar(resp, 'y9-aparece');
          await esperarAvance(i < FRASES.length - 1 ? '→ la siguiente frase' : '→ seguir');
        }
        zonaFrase.replaceChildren();
        zona.replaceChildren();
        resp.replaceChildren();
        rotulo.replaceChildren(rt('Ninguna de las cuatro es el yo como contexto. **Ninguna frase lo es.**', 'p', 'y9-rotulo__texto y9-rotulo__texto--grande'));
        rotulo.classList.remove('oculto');
        reanimar(rotulo, 'y9-aparece');
        await esperarAvance();
      },
    },
    {
      parte: 'Estación 3 · El alfiler',
      nombre: '"Usted está aquí"',
      notas: 'El alfiler es la imagen que reemplaza al "observador" del original. La ventaja es que nadie piensa que el alfiler "hace" algo: solo marca desde dónde.',
      async ejecutar() {
        const marcoPlano = el('div', { class: 'y9-marco-plano' });
        const leyenda = el('p', { class: 'y9-leyenda-plano', 'aria-live': 'polite' });
        const pregunta = el('div', { class: 'y9-zona-pregunta', 'aria-live': 'polite' });
        const zona = el('div', { class: 'y9-zona-voto' });
        const rotulo = el('div', { class: 'y9-rotulo oculto' });
        diapo({ etiqueta: 'El alfiler', titulo: 'Usted está aquí', extra: [leyenda, marcoPlano, pregunta, zona, rotulo], clase: 'diapo--y9-ancha' });
        for (let i = 0; i < CFG.planos.length; i++) {
          if (i > 0) await esperarAvance('→ otro plano');
          const p = CFG.planos[i];
          leyenda.replaceChildren(el('strong', { text: p.titulo }), ' · ', p.texto);
          const nuevo = plano(p.id, p.titulo);
          marcoPlano.replaceChildren(nuevo);
          reanimar(marcoPlano, 'y9-fundido');
        }
        await esperarAvance('→ la pregunta');
        pregunta.replaceChildren(el('p', { class: 'y9-pregunta' }, 'En los tres mapas apareció el alfiler. ', el('strong', { text: '¿Qué marca?' })));
        reanimar(pregunta, 'y9-aparece');
        const OPS = ['El mismo lugar en los tres mapas', t('Desde dónde miran ustedes, en cada mapa', 'Desde dónde miras tú, en cada mapa'), 'Nada'];
        const r = await votar({ zona, opciones: OPS });
        estado.registro.push({ paso: actual + 1, tipo: 'voto', respuesta: OPS[r.i] });
        await esperarAvance('→ seguir');
        pregunta.replaceChildren();
        zona.replaceChildren();
        await rotar(rotulo, [
          'El alfiler no es un lugar del mapa. Es la **relación** entre el mapa y quien lo mira. Por eso aparece en todos.',
          'El yo como contexto es eso: no está en ningún recuerdo, ninguna sensación, ninguna historia. **Aparece en todas, porque es desde donde se miran.**',
        ]);
        await esperarAvance();
      },
    },
    {
      parte: 'Estación 3 · El alfiler',
      nombre: 'Yo a los 8, yo hoy, yo a los 80',
      notas: 'El original obligaba a responder "soy la misma persona" y marcaba como error "soy alguien distinto". Aquí las tres respuestas sirven: en contenido sí cambiaron, en perspectiva no.',
      async ejecutar() {
        const EDADES = ['yo a los 8 años', 'yo hoy', 'yo a los 80 años'];
        const FILAS = [
          ['Gustos', ['los dinosaurios', 'el café de la mañana', 'regar las plantas']],
          ['Miedos', ['la oscuridad', 'equivocarme en público', 'olvidar los nombres']],
          ['Cuerpo', ['1,20 m y rodillas raspadas', 'la espalda cansada', 'manos con arrugas']],
          ['Lo que «soy»', ['«soy el más rápido del curso»', '«soy responsable»', '«soy alguien con muchas historias»']],
        ];
        const celdas = FILAS.map(() => []);
        const columnas = EDADES.map((edad, j) => el(
          'div',
          { class: 'y9-vida__col' },
          el('div', { class: 'y9-vida__pin' }, alfilerSuelto('yo · aquí · ahora')),
          el('span', { class: 'y9-vida__punto', 'aria-hidden': 'true' }),
          el('p', { class: 'y9-vida__edad', text: edad }),
          el('ul', { class: 'y9-vida__lista' }, FILAS.map(([nombre, xs], f) => {
            const li = el('li', { class: 'oculto' }, el('span', { class: 'y9-vida__cat', text: nombre }), xs[j]);
            celdas[f].push(li);
            return li;
          })),
        ));
        const pregunta = el('div', { class: 'y9-zona-pregunta', 'aria-live': 'polite' });
        const zona = el('div', { class: 'y9-zona-voto' });
        const rotulo = el('div', { class: 'y9-rotulo oculto' });
        diapo({ etiqueta: 'El alfiler', titulo: 'Yo a los 8, yo hoy, yo a los 80', extra: [el('div', { class: 'y9-vida' }, columnas), pregunta, zona, rotulo], clase: 'diapo--y9-ancha' });
        for (const fila of celdas) {
          await esperarAvance('→ lo que cambia');
          fila.forEach((li, k) => {
            li.classList.remove('oculto');
            li.style.animationDelay = `${k * 0.12}s`;
            li.classList.add('y9-aparece');
          });
        }
        await esperarAvance('→ la pregunta');
        const PREGUNTAS = [
          { txt: t('¿Cuánto cambió lo que eran (gustos, miedos, cuerpo, lo que «son»)?', '¿Cuánto cambió lo que eras (gustos, miedos, cuerpo, lo que «eres»)?'), ops: ['Mucho', 'Algo', 'Nada'], id: 'contenido' },
          { txt: t('¿Cambió desde dónde decían «yo»?', '¿Cambió desde dónde decías «yo»?'), ops: ['Sí', 'No', 'No lo sé'], id: 'perspectiva' },
        ];
        for (let k = 0; k < PREGUNTAS.length; k++) {
          const P = PREGUNTAS[k];
          if (k > 0) await esperarAvance('→ la otra pregunta');
          pregunta.replaceChildren(el('p', { class: 'y9-pregunta', text: P.txt }));
          reanimar(pregunta, 'y9-aparece');
          const r = await votar({ zona, opciones: P.ops, total: PREGUNTAS.length, hecho: k });
          estado.registro.push({ paso: actual + 1, tipo: 'voto', pregunta: P.id, respuesta: P.ops[r.i] });
        }
        await esperarAvance('→ seguir');
        pregunta.replaceChildren();
        zona.replaceChildren();
        await rotar(rotulo, ['Casi todo el contenido cambió. Lo que se repite es que el de 8 años también decía «yo, aquí, ahora». **Lo que continúa es la perspectiva, no la historia.**']);
        await esperarAvance();
      },
    },
    {
      parte: 'Estación 3 · El alfiler',
      nombre: `${CFG.persona}: "${CFG.pensamiento}" en coordinación y en jerarquía`,
      notas: 'La coordinación no es un error ni algo que haya que eliminar: todos tenemos un yo como contenido, y lo necesitamos (para decir cómo nos llamamos o qué nos gusta). El problema clínico es cuando es la ÚNICA forma de relacionarse con uno mismo (Luciano et al., 2011; Foody et al., 2013; Luciano, 2017). Las funciones de "inútil" pasan a todo el yo, como KESU y BRIM en el lab 04; en la jerarquía, lo que es parte no le pasa sus propiedades al todo (lab 08).',
      async ejecutar() {
        const rotulo = el('div', { class: 'y9-rotulo', 'aria-live': 'polite' });
        const etiquetaEstado = el('p', { class: 'y9-estado-yo' });
        let dibujo;
        let marcoDibujo;
        if (MOVIMIENTO) {
          dibujo = dibujoYo('coord');
          marcoDibujo = el('div', { class: 'y9-marco-yo' }, dibujo.svg);
        } else {
          const a = dibujoYo('coord');
          const b = dibujoYo('jer');
          b.svg.classList.add('oculto');
          dibujo = { a: () => b.svg.classList.remove('oculto') };
          marcoDibujo = el('div', { class: 'y9-marco-yo y9-marco-yo--lado' }, a.svg, b.svg);
        }
        etiquetaEstado.replaceChildren(el('strong', { text: 'Coordinación' }), ' · un solo círculo');
        rotulo.replaceChildren(rt(CFG.siSoy, 'p', 'y9-rotulo__texto'));
        diapo({ etiqueta: `La red de ${CFG.persona} (lab 06)`, titulo: `«${cap(CFG.pensamiento)}» en coordinación y en jerarquía`, extra: [etiquetaEstado, marcoDibujo, rotulo], clase: 'diapo--y9-ancha' });
        await esperarAvance('→ la jerarquía');
        dibujo.a('jer');
        etiquetaEstado.replaceChildren(el('strong', { text: 'Jerarquía' }), ' · un marco con el pensamiento adentro');
        reanimar(etiquetaEstado, 'y9-aparece');
        rotulo.replaceChildren(rt('Si yo **contiene** el pensamiento, el pensamiento es una parte, no el todo.', 'p', 'y9-rotulo__texto'));
        reanimar(rotulo, 'y9-aparece');
        await rotar(rotulo, [
          `La red de ${CFG.persona} no cambió. Cambió la **relación entre el yo y la red**.`,
          `La coherencia defiende el yo como contenido: cada experiencia se acomoda a «${CFG.pensamiento}». Desde el yo como contexto, «${CFG.pensamiento}» es una cosa más que ${CFG.persona} nota, y **la coherencia tiene menos que defender**.`,
        ]);
        await esperarAvance();
      },
    },
    {
      parte: 'Estación 3 · El alfiler',
      nombre: 'La misma frase desde tres lugares',
      notas: 'Pregunta qué le dirían al amigo, y después: "¿Se lo dicen a ustedes mismos?". Es la base de los ejercicios de toma de perspectiva en ACT. Si alguien se emociona en la segunda lectura, valida y no profundices en clase. Patrón esperado: la 3 pesa menos que la 1; la 2 varía mucho.',
      async ejecutar() {
        const LUGARES = [
          { id: 'yo-aqui-ahora', corto: 'Yo · aquí · ahora', txt: t('Léanla como si fuera suya, aquí y ahora.', 'Léela como si fuera tuya, aquí y ahora.'), pide: ' ¿Cuánto pesa, de 1 a 5?' },
          { id: 'yo-entonces', corto: 'Yo · a los 8 años', txt: t('Ahora imaginen que tienen 8 años y se la dicen a ustedes mismos.', 'Ahora imagina que tienes 8 años y te la dices a ti mismo.'), pide: ' ¿Cuánto pesa, de 1 a 5?' },
          { id: 'tu-ahora', corto: 'Tu mejor amigo · hoy', txt: t('Ahora imaginen que su mejor amigo, hoy, dice esta frase sobre sí mismo.', 'Ahora imagina que tu mejor amigo, hoy, dice esta frase sobre sí mismo.'), pide: t(' ¿Cuánto les pesa oírsela, de 1 a 5?', ' ¿Cuánto te pesa oírsela, de 1 a 5?') },
        ];
        const consigna = el('p', { class: 'y9-consigna', 'aria-live': 'polite' });
        const zona = el('div', { class: 'y9-zona-voto' });
        const rotulo = el('div', { class: 'y9-rotulo oculto' });
        diapo({ etiqueta: 'La misma frase desde tres lugares', titulo: '', extra: [el('p', { class: 'y9-frase-grande', text: `«${CFG.frase}»` }), consigna, zona, rotulo], clase: 'diapo--y9-ancha' });
        const valores = [];
        for (let i = 0; i < LUGARES.length; i++) {
          const L = LUGARES[i];
          consigna.replaceChildren(el('span', { class: 'y9-consigna__n', text: String(i + 1) }), L.txt, el('span', { class: 'y9-consigna__pide', text: L.pide }));
          reanimar(consigna, 'y9-aparece');
          const v = await escala(zona);
          valores.push(v);
          estado.registro.push({ paso: actual + 1, tipo: 'escala', lugar: L.id, valor: v });
          await (ALUMNO ? esperar(500) : esperarAvance(i < 2 ? '→ el siguiente lugar' : '→ ver las tres barras'));
        }
        consigna.replaceChildren(el('span', { class: 'y9-consigna__pide', text: t('Y ahora: ¿qué le dirían a su amigo?', 'Y ahora, piensa: ¿qué le dirías a tu amigo?') }));
        zona.replaceChildren(el('div', { class: 'y9-barras y9-barras--escala', role: 'img', 'aria-label': `Cuánto pesó: ${LUGARES.map((L, i) => `${L.corto}, ${valores[i]} de 5`).join('; ')}` }, LUGARES.map((L, i) => {
          const relleno = el('span', { class: 'y9-barra__relleno' });
          relleno.style.setProperty('--y9-valor', String(valores[i] / 5));
          return el('div', { class: 'y9-barra' }, el('span', { class: 'y9-barra__nombre', text: L.corto }), el('span', { class: 'y9-barra__pista' }, relleno), el('span', { class: 'y9-barra__valor', text: `${valores[i]} · ${ESCALA[valores[i] - 1]}` }));
        })));
        await rotar(rotulo, ['La frase no cambió. Cambió **desde dónde** se respondía a ella: yo-aquí-ahora, yo-entonces, tú-ahora. Y con eso, lo que hacía.']);
        await esperarAvance();
      },
    },
    {
      parte: 'Estación 3 · El alfiler',
      nombre: 'En consulta: Valeria',
      notas: 'Escena inventada para la clase. Valeria se habla en yo como contenido ("eres una inútil"). La respuesta que ayuda no discute el contenido: invierte yo-tú y ahora-entonces (la Valeria de 8 años). Discutir agrega datos a la historia; suprimir no cambia desde dónde responde.',
      async ejecutar() {
        const OPS = [
          { txt: '«No eres inútil, mira todo lo que logras.»', pista: 'Discutir el contenido le agrega datos a la historia, y «inútil» sigue en el centro.' },
          { txt: '«Imagina a la Valeria de 8 años cometiendo ese error. ¿Qué necesitaba oír?»', ok: true },
          { txt: '«Intenta no pensar eso.»', pista: 'Suprimir no cambia desde dónde responde: la frase vuelve.' },
        ];
        await consultorio({
          etiqueta: 'En consulta',
          titulo: t('Le toca a la clase', 'Te toca'),
          persona: 'Valeria',
          lineas: [
            ['c', 'Cada vez que me equivoco me digo: «**Eres una inútil**, siempre lo arruinas».'],
            ['t', 'Y cuando te lo dices, ¿qué pasa después?'],
            ['c', 'Me quedo callada todo el día. No intento nada más.'],
          ],
          turno: async ({ zona, globo }) => {
            await esperarAvance(t('→ ¿cómo sigue la terapeuta?', '→ ¿cómo sigue la terapeuta?'));
            const preg = el('p', { class: 'y9-pista-col', text: '¿Cómo sigue la terapeuta?' });
            const caja = el('div');
            const pista = el('p', { class: 'y9-pista-col', 'aria-live': 'polite' });
            zona.replaceChildren(preg, caja, pista);
            for (;;) {
              const r = await votar({ zona: caja, opciones: OPS.map((o) => o.txt) });
              estado.registro.push({ paso: actual + 1, tipo: 'turno', respuesta: OPS[r.i].txt, correcta: !!OPS[r.i].ok });
              if (OPS[r.i].ok) break;
              pista.textContent = OPS[r.i].pista + (ALUMNO ? ' Prueba otra.' : '');
              if (!ALUMNO) break;
              await esperar(700);
            }
            zona.replaceChildren();
            globo('t', OPS[1].txt);
          },
          cierre: 'La terapeuta no discute «inútil». Invierte **yo-tú** y **ahora-entonces**: Valeria responde desde otro lugar, y la frase pesa distinto.',
        });
      },
    },
    {
      parte: 'Cierre',
      nombre: 'Por qué funciona «estoy teniendo el pensamiento de que…»',
      notas: 'Es el puente con el análisis de la defusión de Luciano et al. (2011): las intervenciones de defusión enmarcan jerárquicamente los contenidos respecto del yo-aquí-ahora.',
      async ejecutar() {
        const FILAS = [
          ['uno', '«Soy un fracaso.»', 'Coordinación: un solo círculo.'],
          ['separando', '«Estoy pensando que soy un fracaso.»', 'El círculo empieza a separarse.'],
          ['dentro', '«**Estoy** teniendo el pensamiento de que soy un fracaso.»', '«Estoy»: yo, aquí, ahora. «Teniendo»: el pensamiento es algo que tengo.'],
        ];
        const filas = FILAS.map(([m, frase, nota]) => el('li', { class: 'y9-defusion__fila oculto' }, miniYo(m, '«fracaso»'), el('div', {}, rt(frase, 'p', 'y9-defusion__frase'), el('p', { class: 'y9-defusion__nota', text: nota }))));
        const rotulo = el('div', { class: 'y9-rotulo oculto' });
        diapo({ etiqueta: 'Cierre', titulo: '«Estoy teniendo el pensamiento de que…»', extra: [el('ol', { class: 'y9-defusion' }, filas), rotulo], clase: 'diapo--y9-ancha' });
        await revelar(filas, '→ la siguiente versión (lab 05)');
        await rotar(rotulo, ['En el lab 05 vimos que la defusión cambia la clave funcional. Ahora vemos **cómo**: con un marco deíctico (yo-aquí-ahora) y uno de jerarquía (tengo, contiene).']);
        await esperarAvance();
      },
    },
    {
      parte: 'Cierre',
      nombre: 'Desde dónde: el puente a la Matrix',
      notas: 'Cierra la pregunta del lab y anuncia el cierre clínico del curso: es el paso 2 de los 3 pasos de ACT-RFT, "ayudar a discriminar desarrollando un punto de observación" (Törneke et al., 2016), con las preguntas deícticas de tus diapositivas: "¿Cómo llamarías a este loop?", "Si te pudieras ver a ti mismo con este patrón, ¿qué pensarías?". La clase ya sabe por qué funcionan. (Polk et al., 2016)',
      async ejecutar() {
        const quien = el('span', { class: 'y9-quien', text: 'Quién' });
        const pregunta = el('p', { class: 'y9-pregunta-final' }, '¿', quien, ' es el que nota que estás pensando?');
        const zona = el('div', { class: 'y9-final' });
        diapo({ etiqueta: 'Cierre', titulo: '', extra: [pregunta, zona], clase: 'diapo--y9-ancha' });
        await esperarAvance('→ cambiar la pregunta');
        quien.classList.add('y9-quien--tachado');
        const nueva = el('span', { class: 'y9-desde y9-aparece', text: 'Desde dónde' });
        pregunta.replaceChildren('¿', quien, ' ', nueva, ' notas que estás pensando?');
        zona.replaceChildren(el('div', { class: 'y9-final__pin y9-aparece' }, alfilerSuelto('aquí, ahora')));
        await esperarAvance('→ la Matrix');
        const matrix = el(
          'div',
          { class: 'y9-matrix', role: 'img', 'aria-label': 'La cruz de la Matrix con cuatro rótulos: lo que notas con los cinco sentidos, lo que notas por dentro, lo que te importa y lo que haces. En el centro, el alfiler: desde dónde lo notas.' },
          el('span', { class: 'y9-matrix__eje y9-matrix__eje--v', 'aria-hidden': 'true' }),
          el('span', { class: 'y9-matrix__eje y9-matrix__eje--h', 'aria-hidden': 'true' }),
          el('span', { class: 'y9-matrix__r y9-matrix__r--arriba', text: 'Lo que notas con los cinco sentidos' }),
          el('span', { class: 'y9-matrix__r y9-matrix__r--abajo', text: 'Lo que notas por dentro' }),
          el('span', { class: 'y9-matrix__r y9-matrix__r--der-abajo', text: 'Lo que te importa' }),
          el('span', { class: 'y9-matrix__r y9-matrix__r--der-arriba', text: 'Lo que haces' }),
          el('div', { class: 'y9-matrix__centro' }, alfilerSuelto('desde dónde')),
        );
        diapo({
          etiqueta: 'Lo seguimos en el cierre del curso',
          titulo: 'Desde dónde',
          cuerpo: ['No es un quién. Es un **desde dónde**.'],
          extra: matrix,
          clase: 'diapo--y9-ancha',
        });
        await esperarAvance('→ terminar', 'Terminar');
        if (ALUMNO) {
          resumenAlumno();
          limpiarTextos();
          borrarGuardado();
        } else {
          const volver = el('a', { class: 'il-btn il-btn--secondary', href: '/itaca/docente' }, 'Volver a la zona docente');
          diapo({ etiqueta: 'Fin', titulo: 'Fin del experimento', cuerpo: ['R para empezar de nuevo · I para ir a cualquier paso · ← para volver'], extra: el('p', { class: 'fin-acciones' }, volver) });
        }
        pista.textContent = '';
      },
    },
  ];

  function resumenAlumno() {
    const regs = registrosPerspectiva();
    const media = (nivel) => {
      const xs = regs.filter((r) => r.nivel === nivel && Number.isFinite(r.ms)).map((r) => r.ms);
      return xs.length ? segundos(xs.reduce((a, b) => a + b, 0) / xs.length) : '—';
    };
    const cols = estado.registro.filter((r) => r.tipo === 'columna');
    const pesos = estado.registro.filter((r) => r.tipo === 'escala');
    const item = (rotulo, cifra, detalle) => el('div', { class: 'resumen__item' }, el('p', { class: 'resumen__rotulo', text: rotulo }), el('p', { class: 'resumen__cifra', text: cifra }), el('p', { class: 'resumen__detalle', text: detalle }));
    const otraVez = el('button', { type: 'button', class: 'il-btn il-btn--secondary', text: 'Empezar de nuevo' });
    otraVez.addEventListener('click', () => reiniciar());
    const seguir = el('a', { class: 'il-btn il-btn--primary', href: URL_SIGUIENTE }, 'Seguir con el laboratorio', ico('arrow'));
    diapo({
      etiqueta: 'Fin',
      titulo: 'Así respondiste',
      cuerpo: ['No hay respuestas buenas o malas. Es lo que hiciste, para mirarlo con calma en «Qué acaba de pasar».'],
      extra: [
        el(
          'div',
          { class: 'resumen' },
          item('Acto 1 · tus tiempos', `${media('simple')} → ${media('doble')}`, `Simples ${media('simple')} · invertidas ${media('invertida')} · doble ${media('doble')}`),
          item('Acto 2 · ¿en qué columna va?', `${cols.filter((r) => r.correcta).length} de ${cols.length || 4}`, 'frases puestas en la columna que se explicó. Lo que escribiste ya se borró.'),
          item('Acto 3 · cuánto pesó la frase', pesos.length ? pesos.map((p) => p.valor).join(' · ') : '—', 'desde yo-aquí-ahora, desde tus 8 años y desde tu mejor amigo'),
        ),
        el('p', { class: 'fin-acciones' }, seguir, otraVez),
      ],
      clase: 'diapo--red',
    });
  }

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
      el('p', { class: 'esc-indice__ayuda', text: 'Teclas: → avanzar · ← paso anterior · 1 2 3 elegir · 1 a 5 escala · D la clase se dividió · F pantalla completa · N notas · R reiniciar · Esc cerrar' }),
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

  function irA(i) {
    abortarTodo();
    // Al volver a un paso, se olvidan sus respuestas y las de los pasos siguientes (el registro usa el número de paso, de 1 a 20).
    estado.registro = estado.registro.filter((r) => r.paso <= i);
    setTimeout(() => correr(i), 0);
  }

  function reiniciar() {
    estado.registro = [];
    limpiarTextos();
    borrarGuardado();
    irA(0);
  }

  dibujarBarraPasos();
  correr(0);
})();
