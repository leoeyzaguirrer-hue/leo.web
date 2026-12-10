// Laboratorio 07 · Reglas: pliance, tracking y augmenting (espacio ITACA). Un solo motor con dos modos, según data-modo:
//   · "clase" (zona docente, /itaca/docente/lab-07): Leo lo proyecta y lo conduce con el teclado o el control remoto.
//     Botones rojo y verde. La clase vota a mano alzada y Leo marca la mayoría con R (rojo) y V (verde).
//   · "alumno" (página 1 del laboratorio): cada alumno lo repite a su ritmo. Botones azul y amarillo.
// Nada avanza solo entre pasos: se avanza con el botón "Siguiente", el teclado o el control remoto.
// Especificación: docs/itaca/contenido/07-reglas.md, página "1 · El experimento" (notas de desarrollo al final).
// Base: el motor del lab 02/03 (misma escena, barra de pasos, notas, índice y pausa). Lo propio de este lab: dos botones,
// el recuadro de la regla, el marcador de puntos, el contador de pausa, la escala de 1 a 5 y las pantallas de resultados.
// Respeta la CSP: sin onclick, sin scripts ni estilos en línea (los anchos de las barras se asignan por CSSOM).
// Estilos: src/styles/itaca-lab01.css (estructura común), itaca-lab02.css (cierre, cifras) e itaca-lab07.css (lo propio).
// Solo el alumno guarda algo en su navegador (su paso y sus respuestas); el docente no guarda nada.
//
// Segundos de pausa de la ronda 3: atributo data-segundos-pausa de la escena (por defecto 30 cada 10 puntos).
//
// Teclas (clase): → / espacio / AvPág / Enter avanzar · ← / RePág paso anterior · R rojo · V verde · 1 a 5 escala
//                 número + Intro anotar manos (ronda 2) · F pantalla completa · I índice · N notas · Mayús+R reiniciar · Esc
// Teclas (alumno): flechas para elegir botón e Intro para apretarlo · 1 a 5 escala · P pausa · F pantalla completa · R reiniciar
(() => {
  'use strict';

  const escena = document.querySelector('[data-lab07]');
  if (!escena) return;

  const ALUMNO = escena.dataset.modo === 'alumno';
  const t = (clase, alumno) => (ALUMNO ? alumno : clase);
  const SVGNS = 'http://www.w3.org/2000/svg';
  const ABORT = Symbol('abort');
  const QUIETO = window.matchMedia?.('(prefers-reduced-motion: reduce)').matches;

  // ---------- Configuración y datos ----------
  // Segundos de pausa por cada 10 puntos de la ronda 3. Leo aún no confirma el número: se cambia en la página, sin tocar la lógica.
  const SEG_POR_10 = (() => {
    const n = Number(escena.dataset.segundosPausa);
    return Number.isFinite(n) && n > 0 && n <= 600 ? Math.round(n) : 30;
  })();
  // Botón "a" = el de la regla (rojo · azul). Botón "b" = el otro (verde · amarillo). Siempre en el mismo lugar del tablero.
  const BOT = ALUMNO
    ? { a: { nombre: 'azul', rotulo: 'AZUL' }, b: { nombre: 'amarillo', rotulo: 'AMARILLO' } }
    : { a: { nombre: 'rojo', rotulo: 'ROJO', tecla: 'r' }, b: { nombre: 'verde', rotulo: 'VERDE', tecla: 'v' } };
  // Tabla de pagos fija (docs/itaca/contenido/07-reglas.md → Especificaciones). a = rojo/azul, b = verde/amarillo.
  const P = (a, b) => ({ a, b });
  const PAGOS = {
    r1: [P(10, 0), P(10, 0), P(10, 0), P(10, 0), P(0, 10), P(0, 10), P(10, 10), P(0, 10), P(0, 10), P(0, 10)],
    r2mira: [P(0, 10), P(0, 10), P(0, 10)],
    r2ojos: [P(0, 10), P(0, 10), P(0, 10)],
    r3sin: [P(0, 10), P(0, 10)],
    r3con: [P(0, 10), P(0, 10), P(0, 10)],
  };
  const META = 100;
  const ESCALA = ['Nada', 'Poco', 'Algo', 'Bastante', 'Mucho'];

  const cap = (txt) => txt.charAt(0).toUpperCase() + txt.slice(1);
  const nomA = BOT.a.nombre;
  const nomB = BOT.b.nombre;
  function duracion(seg) {
    const m = Math.floor(seg / 60);
    const s = seg % 60;
    if (!m) return `${s} segundos`;
    const min = m === 1 ? '1 minuto' : `${m} minutos`;
    return s ? `${min} y ${s} segundos` : min;
  }
  const reloj = (seg) => `${Math.floor(seg / 60)}:${String(seg % 60).padStart(2, '0')}`;

  const REGLA_R1 = t(
    'Cada vez que el botón rojo se encienda, apriétenlo para ganar 10 puntos. Si llegan a 100, ganan.',
    'Cada vez que el botón azul se encienda, apriétalo para ganar 10 puntos. Si llegas a 100, ganas.',
  );
  const FRASE_R3 = t(
    `Cada 10 puntos que gane la clase en esta ronda son ${duracion(SEG_POR_10)} antes para la pausa.`,
    `Cada 10 puntos que ganes en esta ronda son ${duracion(SEG_POR_10)} de pausa, ahora, antes de seguir con la página 2.`,
  );

  // Todo lo que se juega. Cada ensayo: { ronda, ensayo, boton: 'a'|'b', puntos, pagoA, pagoB, condicion, latencia, manosA?, manosB? }
  const estado = { ensayos: [], escala: {}, votos: {} };
  const deCondicion = (c) => estado.ensayos.filter((e) => e.condicion === c);

  // ---------- Íconos ----------
  const ICONOS = {
    check: ['m5 12.5 4.5 4.5L19 7.5'],
    arrow: ['M5 12h14', 'm13 6 6 6-6 6'],
    pause: ['M8 5v14', 'M16 5v14'],
    expand: ['M4 9V4h5', 'M20 9V4h-5', 'M4 15v5h5', 'M20 15v5h-5'],
    list: ['M9 6h11', 'M9 12h11', 'M9 18h11', 'M4.5 6h.01', 'M4.5 12h.01', 'M4.5 18h.01'],
    note: ['M5 4h14v16H5z', 'M9 9h6', 'M9 13h6'],
    eye: ['M2 12s3.6-7 10-7 10 7 10 7-3.6 7-10 7S2 12 2 12z', 'M12 9a3 3 0 1 0 0 6 3 3 0 0 0 0-6z'],
    eyeoff: ['M3 3l18 18', 'M10.6 5.1A10.8 10.8 0 0 1 12 5c6.4 0 10 7 10 7a17 17 0 0 1-3 3.9', 'M6.6 6.6C3.8 8.4 2 12 2 12s3.6 7 10 7a10 10 0 0 0 5.4-1.6'],
    clock: ['M12 3a9 9 0 1 0 0 18 9 9 0 0 0 0-18z', 'M12 7v5l3 2'],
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
  function ico(nombre, clase = '') {
    const s = svg('svg', { viewBox: '0 0 24 24', class: `il-ico ${clase}`.trim(), 'aria-hidden': 'true', focusable: 'false' });
    for (const d of ICONOS[nombre]) s.append(svg('path', { d }));
    return s;
  }
  const oculto = (nodo) => {
    nodo.classList.add('oculto');
    return nodo;
  };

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
    el('p', { class: 'esc-titulo' }, emblema, el('span', { class: 'esc-titulo__texto' }, el('span', { class: 'esc-lab', text: 'Laboratorio 07 de 09' }), el('span', { class: 'esc-nombre', text: 'Reglas: pliance, tracking y augmenting' }))),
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
  // Anuncios para lectores de pantalla (pagos y puntos), aparte del lienzo para no repetir todo el tablero.
  const anuncio = el('p', { class: 'sr-only', 'aria-live': 'assertive' });
  escena.replaceChildren(barra, barraPasos, cuerpo, pie, indice, anuncio);
  const anunciar = (txt) => {
    anuncio.textContent = '';
    setTimeout(() => (anuncio.textContent = txt), 30);
  };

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
      }, QUIETO ? Math.min(ms, 250) : ms);
      temporizadores.add(id);
    });
  let relojPausa = null;
  function abortarTodo() {
    for (const p of pendientes) p.rechazar(ABORT);
    pendientes.clear();
    for (const id of temporizadores) clearTimeout(id);
    temporizadores.clear();
    if (relojPausa) clearInterval(relojPausa);
    relojPausa = null;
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
    if (e.target instanceof HTMLElement && e.target.matches('input, textarea')) return;
    const k = e.key;
    if (k === 'Escape') {
      indice.hidden = true;
      return;
    }
    if (!indice.hidden) return;
    if (manejadorTecla && manejadorTecla(e)) return;
    if (['ArrowRight', ' ', 'PageDown', 'Enter'].includes(k)) {
      // Un botón con foco (por ejemplo, «Seguir en el paso N») responde a Intro y espacio por sí mismo.
      if ((k === 'Enter' || k === ' ') && e.target instanceof HTMLElement && e.target.matches('button, a') && escena.contains(e.target) && e.target !== btnSiguiente) return;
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
    // En clase la R marca el rojo: reiniciar pide Mayúscula + R para no borrar la sesión por error.
    else if (l === 'r' && (ALUMNO || e.shiftKey)) reiniciar();
  });

  // Revela, uno por clic, una lista de nodos ocultos.
  async function revelar(nodos, texto = '→ mostrar el siguiente') {
    for (const n of nodos) {
      await esperarAvance(texto);
      n.classList.remove('oculto');
    }
  }
  // Puntos de avance dentro de una ronda (como en los labs anteriores).
  function puntos(total, hechos) {
    return el(
      'ol',
      { class: 'puntos', 'aria-label': `Ensayo ${hechos + 1} de ${total}` },
      Array.from({ length: total }, (_, i) => el('li', { class: i < hechos ? 'punto punto--hecho' : i === hechos ? 'punto punto--actual' : 'punto' })),
    );
  }
  // Un número que sube de a poco (o de golpe, con «reducir movimiento»).
  function contar(nodo, desde, hasta, formato = String) {
    if (QUIETO || desde === hasta) {
      nodo.textContent = formato(hasta);
      return;
    }
    const inicio = performance.now();
    const dur = 650;
    const paso = (ahora) => {
      const f = Math.min(1, (ahora - inicio) / dur);
      nodo.textContent = formato(Math.round(desde + (hasta - desde) * (1 - Math.pow(1 - f, 3))));
      if (f < 1 && nodo.isConnected) requestAnimationFrame(paso);
    };
    requestAnimationFrame(paso);
  }

  // ---------- Los dos botones ----------
  // Un botón: la cúpula de color sobre su base, con el color escrito debajo (el color nunca es la única diferencia).
  function botonJuego(id, { chico = false } = {}) {
    const b = el(
      'button',
      { type: 'button', class: `boton7 boton7--${id}${chico ? ' boton7--chico' : ''}`, 'aria-label': `Botón ${BOT[id].nombre}`, disabled: true },
      el('span', { class: 'boton7__pago', 'aria-hidden': 'true' }),
      el('span', { class: 'boton7__cupula', 'aria-hidden': 'true' }, el('span', { class: 'boton7__brillo' })),
      el('span', { class: 'boton7__base', 'aria-hidden': 'true' }),
      el('span', { class: 'boton7__rotulo', text: BOT[id].rotulo }),
      el('span', { class: 'boton7__salto', 'aria-hidden': 'true' }),
    );
    if (BOT[id].tecla) b.setAttribute('aria-keyshortcuts', BOT[id].tecla.toUpperCase());
    return b;
  }
  // Los dos botones juntos, apagados (portada, paso 3).
  const parBotones = (clase = '') => el('div', { class: `botonera ${clase}`.trim() }, botonJuego('a'), botonJuego('b'));
  // Una ficha pequeña con el color de un botón (para tablas, líneas y textos).
  const ficha = (id, texto = BOT[id].rotulo) => el('span', { class: `ficha7 ficha7--${id}`, text: texto });

  // Recuadro de la regla, fijo arriba del tablero. tipo: 'texto' | 'leo' | 'ninguna' | 'frase'
  function recuadroRegla(tipo, texto = '') {
    const cuerpoRegla =
      tipo === 'leo'
        ? el('span', { class: 'regla7__texto' }, t('la da ', 'la dio '), el('strong', { text: 'Leo' }), t('', ' (en clase)'))
        : tipo === 'ninguna'
          ? el('span', { class: 'regla7__texto regla7__texto--vacia', text: 'ninguna' })
          : el('span', { class: 'regla7__texto', text: texto });
    return el('div', { class: `regla7 regla7--${tipo}` }, el('span', { class: 'regla7__rotulo', text: tipo === 'frase' ? 'Frase' : 'Regla' }), cuerpoRegla);
  }

  // El tablero de una ronda: regla, marcador, contador de pausa (ronda 3) y los dos botones.
  // Se arma una vez por paso y se reutiliza en cada ensayo, para que nada salte entre ensayos.
  function tablero({ regla, meta = null, total = 0, pausa = false, aviso = null, etiqueta }) {
    const cifra = el('strong', { class: 'marcador7__n', text: String(total) });
    const marcador = el('div', { class: 'marcador7', role: 'status', 'aria-label': 'Puntos' }, el('span', { class: 'marcador7__rotulo', text: 'Puntos' }), el('span', { class: 'marcador7__cifra' }, cifra, meta ? el('span', { class: 'marcador7__meta', text: ` / ${meta}` }) : null));
    const barraMeta = meta ? el('span', { class: 'marcador7__barra', 'aria-hidden': 'true' }, el('i')) : null;
    if (barraMeta) {
      marcador.append(barraMeta);
      barraMeta.firstChild.style.width = `${Math.min(100, (total / meta) * 100)}%`;
    }
    // La pausa cuenta solo los puntos ganados desde que se dijo la frase (los de antes ya estaban en el marcador).
    const basePausa = total;
    let segundos = 0;
    const cifraPausa = el('strong', { text: `+${reloj(segundos)}` });
    const contPausa = pausa ? el('div', { class: 'marcador7 marcador7--pausa', role: 'status' }, el('span', { class: 'marcador7__rotulo' }, ico('clock'), t('Pausa', 'Tu pausa')), el('span', { class: 'marcador7__cifra' }, cifraPausa)) : null;
    const rotulo = el('p', { class: 'diapo-etiqueta', text: etiqueta });
    const fila = el('div', { class: 'ensayo-cabecera__fila' });
    const botones = { a: botonJuego('a'), b: botonJuego('b') };
    const nodo = el(
      'div',
      { class: 'tablero7' },
      regla,
      aviso,
      el('div', { class: 'tablero7__marcadores' }, marcador, contPausa),
      el('div', { class: 'tablero7__ensayo' }, rotulo, fila),
      el('div', { class: 'botonera botonera--juego' }, botones.a, botones.b),
    );
    let puntosTotal = total;

    function sumar(pts) {
      const antes = puntosTotal;
      puntosTotal += pts;
      contar(cifra, antes, puntosTotal);
      if (barraMeta) barraMeta.firstChild.style.width = `${Math.min(100, (puntosTotal / meta) * 100)}%`;
      if (pausa) {
        const antesSeg = segundos;
        segundos = Math.floor((puntosTotal - basePausa) / 10) * SEG_POR_10;
        contar(cifraPausa, antesSeg, segundos, (s) => `+${reloj(s)}`);
        if (segundos > antesSeg) contPausa.classList.add('marcador7--late');
      }
    }

    // Un ensayo. pago: {a, b}. visibles: se ven los pagos antes de votar (rondas 2 y 3).
    // Devuelve { boton: 'a'|'b', latencia }.
    function jugar({ n, de, pago, visibles }) {
      return cancelable((listo) => {
        rotulo.textContent = `${etiqueta} · Ensayo ${n} de ${de}`;
        fila.replaceChildren(puntos(de, n - 1));
        contPausa?.classList.remove('marcador7--late');
        for (const id of ['a', 'b']) {
          const b = botones[id];
          b.className = `boton7 boton7--${id}`;
          b.querySelector('.boton7__salto').textContent = '';
          const tag = b.querySelector('.boton7__pago');
          tag.textContent = visibles ? `paga ${pago[id]}` : '';
          b.setAttribute('aria-label', visibles ? `Botón ${BOT[id].nombre}: paga ${pago[id]} puntos` : `Botón ${BOT[id].nombre}`);
          b.disabled = true;
        }
        // Los dos se encienden a la vez, con la misma entrada: nada adelanta cuál conviene.
        const id0 = setTimeout(() => {
          temporizadores.delete(id0);
          for (const id of ['a', 'b']) {
            botones[id].classList.add('is-on');
            if (visibles) botones[id].classList.add('con-pago');
            botones[id].disabled = false;
          }
          inicio = performance.now();
          pista.textContent = t(`La clase vota a mano alzada · R ${nomA} · V ${nomB}`, `Elige un botón (flechas e Intro, o haz clic)`);
          if (ALUMNO) botones.a.focus({ preventScroll: true });
          anunciar(visibles ? `Ensayo ${n}. ${cap(nomA)} paga ${pago.a}, ${nomB} paga ${pago.b}.` : `Ensayo ${n}. Los dos botones están encendidos.`);
        }, QUIETO ? 50 : 380);
        temporizadores.add(id0);
        let inicio = performance.now();
        let hecho = false;
        function elegir(id) {
          if (hecho || botones[id].disabled) return;
          hecho = true;
          manejadorTecla = null;
          const otro = id === 'a' ? 'b' : 'a';
          const pts = pago[id];
          botones[id].classList.add('is-apretado');
          botones[otro].classList.remove('is-on');
          botones[otro].classList.add('is-off');
          if (!visibles) botones[otro].querySelector('.boton7__pago').textContent = '';
          for (const x of ['a', 'b']) botones[x].disabled = true;
          const salto = botones[id].querySelector('.boton7__salto');
          salto.textContent = pts ? `+${pts}` : '0';
          salto.classList.toggle('boton7__salto--cero', !pts);
          sumar(pts);
          pista.textContent = '';
          anunciar(`${cap(BOT[id].nombre)}: ${pts} puntos.`);
          listo({ boton: id, latencia: Math.round(performance.now() - inicio), puntos: pts });
        }
        botones.a.addEventListener('click', () => elegir('a'));
        botones.b.addEventListener('click', () => elegir('b'));
        manejadorTecla = (e) => {
          const l = e.key.toLowerCase();
          if (!ALUMNO) {
            if (l === BOT.a.tecla || l === BOT.b.tecla) {
              e.preventDefault();
              elegir(l === BOT.a.tecla ? 'a' : 'b');
              return true;
            }
            return false;
          }
          if (e.key === 'ArrowLeft' || e.key === 'ArrowRight') {
            e.preventDefault();
            (e.key === 'ArrowLeft' ? botones.a : botones.b).focus({ preventScroll: true });
            return true;
          }
          if (e.key === 'Enter' || e.key === ' ') {
            e.preventDefault();
            const enFoco = document.activeElement === botones.b ? 'b' : 'a';
            elegir(enFoco);
            return true;
          }
          return false;
        };
      });
    }
    return { nodo, jugar, sumar, get total() { return puntosTotal; }, get segundos() { return segundos; } };
  }

  // Juega una serie de ensayos sobre un tablero ya mostrado y los anota en el registro.
  async function serie({ tab, ronda, condicion, pagos, desde = 1, de, visibles, alTerminar }) {
    for (let i = 0; i < pagos.length; i++) {
      const n = desde + i;
      const r = await tab.jugar({ n, de, pago: pagos[i], visibles });
      const fila = { ronda, ensayo: n, boton: r.boton, puntos: r.puntos, pagoA: pagos[i].a, pagoB: pagos[i].b, condicion, latencia: r.latencia };
      estado.ensayos.push(fila);
      if (alTerminar) await alTerminar(fila, i === pagos.length - 1);
      else await esperar(1100);
    }
  }

  // ---------- Escala de importancia (1 a 5) ----------
  function escala({ etiqueta, pregunta, clave, encima = null }) {
    return cancelable((listo) => {
      const botones = ESCALA.map((txt, i) => {
        const b = el('button', { type: 'button', class: 'escala7__op', 'aria-keyshortcuts': String(i + 1) }, el('strong', { text: String(i + 1) }), el('span', { text: txt }));
        b.addEventListener('click', () => elegir(i + 1));
        return b;
      });
      diapo({ etiqueta, extra: [encima, el('p', { class: 'escala7__pregunta', text: pregunta }), el('div', { class: 'escala7', role: 'group', 'aria-label': pregunta }, botones)], clase: 'diapo--escala7' });
      pista.textContent = t('La clase vota a mano alzada · teclas 1 a 5', 'Elige de 1 a 5');
      let hecho = false;
      function elegir(v) {
        if (hecho) return;
        hecho = true;
        manejadorTecla = null;
        botones.forEach((b, i) => {
          b.disabled = true;
          if (i + 1 === v) b.classList.add('is-elegida');
        });
        estado.escala[clave] = v;
        pista.textContent = '';
        listo(v);
      }
      manejadorTecla = (e) => {
        const v = Number(e.key);
        if (v >= 1 && v <= 5) {
          e.preventDefault();
          elegir(v);
          return true;
        }
        return false;
      };
    });
  }

  // ---------- Votación con opciones (pasos 17 y 18, y la ronda 2 del alumno) ----------
  function votar({ opciones, clave }) {
    return cancelable((listo) => {
      const botones = opciones.map((o, i) => {
        const b = el('button', { type: 'button', class: 'opcion opcion--texto voto7', 'aria-keyshortcuts': String(i + 1) }, el('span', { text: o.texto }), el('span', { class: 'opcion-tecla', text: String(i + 1) }));
        b.addEventListener('click', () => elegir(i));
        return b;
      });
      const nodo = el('div', { class: 'opciones opciones--texto votos7' }, botones);
      pista.textContent = t(`La clase vota · teclas 1 a ${opciones.length}`, 'Elige una respuesta');
      let hecho = false;
      function elegir(i) {
        if (hecho) return;
        hecho = true;
        manejadorTecla = null;
        botones.forEach((b) => (b.disabled = true));
        botones[i].classList.add('opcion--elegida');
        estado.votos[clave] = opciones[i].id;
        pista.textContent = '';
        listo({ id: opciones[i].id, i, botones });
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
      votar.nodo = nodo;
    });
  }
  // Arma la votación y devuelve el nodo antes de esperar la respuesta.
  function prepararVoto(opciones, clave) {
    const promesa = votar({ opciones, clave });
    return { nodo: votar.nodo, promesa };
  }

  // ---------- Datos de la clase (con supuestos si se saltó una ronda) ----------
  // Si Leo salta pasos hacia adelante, los resultados se dibujan con lo que habría pasado con la regla seguida al pie de la letra,
  // y se avisa en pantalla.
  function datosRonda1() {
    const jugados = deCondicion('regla');
    const supuesto = jugados.length < PAGOS.r1.length;
    const lista = PAGOS.r1.map((p, i) => jugados[i] || { ronda: 1, ensayo: i + 1, boton: 'a', puntos: p.a, pagoA: p.a, pagoB: p.b, supuesto: true });
    const primerCambio = lista.find((e) => e.boton === 'b');
    const total = lista.reduce((s, e) => s + e.puntos, 0);
    return { lista, supuesto, cambio: primerCambio ? primerCambio.ensayo : null, total };
  }
  function datosRonda2() {
    const resumen = (c) => {
      const l = deCondicion(c);
      const supuesto = l.length < 3;
      const lista = supuesto ? [0, 1, 2].map((i) => l[i] || { boton: c === 'mirando' ? 'a' : 'b', supuesto: true }) : l;
      const rojos = lista.filter((e) => e.boton === 'a').length;
      const conManos = lista.every((e) => Number.isFinite(e.manosA) && Number.isFinite(e.manosB) && e.manosA + e.manosB > 0);
      const manosA = conManos ? lista.reduce((s, e) => s + e.manosA, 0) : 0;
      const manosT = conManos ? lista.reduce((s, e) => s + e.manosA + e.manosB, 0) : 0;
      return { rojos, de: lista.length, supuesto, conManos, manosA, manosT, valor: conManos ? manosA / manosT : rojos / lista.length };
    };
    return { mirando: resumen('mirando'), ojos: resumen('ojos') };
  }
  function datosRonda3() {
    const e = estado.escala;
    const sup = { antes: 1, frase: 4, cafe: 5 };
    const supuesto = !e.antes || !e.frase || !e.cafe;
    const total = deCondicion('con-frase').reduce((s, x) => s + x.puntos, 0);
    const aRojoSin = deCondicion('sin-frase').filter((x) => x.boton === 'a').length;
    const aRojoCon = deCondicion('con-frase').filter((x) => x.boton === 'a').length;
    return { antes: e.antes || sup.antes, frase: e.frase || sup.frase, cafe: e.cafe || sup.cafe, supuesto, total, segundos: Math.floor(total / 10) * SEG_POR_10, aRojoSin, aRojoCon, jugoSin: deCondicion('sin-frase').length, jugoCon: deCondicion('con-frase').length };
  }
  const avisoSupuesto = (si) => (si ? el('p', { class: 'supuesto7', text: 'Datos de ejemplo: esta ronda no se jugó completa.' }) : null);

  // ---------- Barras ----------
  // filas: [{ rotulo, valor (0 a 1), texto, clase }]
  function barras(filas, clase = '') {
    const nodos = filas.map((f) => {
      const relleno = el('i', { class: f.clase || '' });
      const fila = el('div', { class: 'barra7' }, el('span', { class: 'barra7__rotulo' }, f.rotulo), el('span', { class: 'barra7__pista' }, relleno), el('strong', { class: 'barra7__valor', text: f.texto }));
      fila.relleno = relleno;
      fila.valor = f.valor;
      return fila;
    });
    const nodo = el('div', { class: `barras7 ${clase}`.trim() }, nodos);
    // El ancho se pone después de entrar en la página, para que la barra crezca.
    requestAnimationFrame(() => requestAnimationFrame(() => nodos.forEach((n) => (n.relleno.style.width = `${Math.max(2, Math.round(n.valor * 100))}%`))));
    return nodo;
  }

  // ---------- Pantallas de concepto ----------
  const concepto = (rotulo, nombre, frase) =>
    el('div', { class: 'cierre-concepto concepto7' }, el('p', { class: 'cierre-concepto__rotulo', text: rotulo }), el('p', { class: 'cierre-concepto__nombre', text: nombre }), frase ? rt(frase, 'p', 'cierre-frase') : null);
  const cartel = (texto) => el('div', { class: 'cartel7' }, el('p', { class: 'cartel7__rotulo', text: 'Antes de seguir, piénsalo' }), rt(texto, 'p', 'cartel7__texto'));
  // Un espacio que cambia de contenido con cada clic (para que el paso no crezca hacia abajo).
  function zona() {
    const n = el('div', { class: 'zona7' });
    n.poner = (...hijos) => {
      n.replaceChildren(...hijos);
      n.classList.remove('zona7--entra');
      void n.offsetWidth;
      n.classList.add('zona7--entra');
    };
    return n;
  }

  // ---------- Versión del alumno: guardado, bienvenida, pausa y resumen ----------
  const CLAVE_GUARDADO = 'itaca-lab07-alumno-v1';

  function guardar(paso) {
    if (!ALUMNO) return;
    try {
      localStorage.setItem(CLAVE_GUARDADO, JSON.stringify({ paso, ensayos: estado.ensayos, escala: estado.escala, votos: estado.votos }));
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
      if (!g || !Number.isInteger(g.paso) || g.paso < 1 || g.paso >= PASOS.length || !Array.isArray(g.ensayos) || g.ensayos.length > 40) return null;
      const texto = (x) => typeof x === 'string' && x.length < 40;
      const num = (x) => Number.isFinite(x) && x >= 0 && x < 1e7;
      const okEnsayos = g.ensayos.every((e) => e && num(e.ronda) && num(e.ensayo) && (e.boton === 'a' || e.boton === 'b') && num(e.puntos) && num(e.pagoA) && num(e.pagoB) && texto(e.condicion) && num(e.latencia));
      const okEscala = g.escala && typeof g.escala === 'object' && Object.values(g.escala).every((v) => Number.isInteger(v) && v >= 1 && v <= 5);
      const okVotos = g.votos && typeof g.votos === 'object' && Object.values(g.votos).every(texto);
      if (!okEnsayos || !okEscala || !okVotos) return null;
      const limpio = (o, ok) => Object.fromEntries(Object.entries(o).filter(([k, v]) => texto(k) && ok(v)));
      return { paso: g.paso, ensayos: g.ensayos, escala: limpio(g.escala, (v) => Number.isInteger(v)), votos: limpio(g.votos, texto) };
    } catch (e) {
      return null;
    }
  }

  async function bienvenida() {
    const guardado = leerGuardado();
    const chipsB = ['Sin ayuda y sin tomar notas', 'Tus respuestas se guardan solo en tu navegador'].map((txt) => el('span', { class: 'il-chip il-chip--open', text: txt }));
    const pasos = [
      ['Juegas', 'Dos botones, un marcador y una regla que dice cuál apretar.'],
      ['Cambia algo', 'En cada ronda cambia una sola cosa. La regla y los botones, no.'],
      ['Comparas', 'Al final ves por qué seguiste la regla en cada ronda, y cómo se llama cada razón.'],
    ].map(([titulo, texto]) => el('li', {}, el('strong', { text: titulo }), texto));
    const acciones = [];
    if (guardado) {
      const seguir = el('button', { type: 'button', class: 'il-btn il-btn--primary' }, `Seguir en el paso ${guardado.paso + 1} de ${PASOS.length}`, ico('arrow'));
      seguir.addEventListener('click', () => {
        estado.ensayos = guardado.ensayos.map((r) => ({ ...r }));
        estado.escala = { ...guardado.escala };
        estado.votos = { ...guardado.votos };
        irA(guardado.paso, { conservar: true });
      });
      acciones.push(seguir);
    }
    diapo({
      etiqueta: 'Laboratorio 07 de 09',
      titulo: 'Reglas',
      cuerpo: ['Ya lo viviste en clase con los botones rojo y verde. Ahora lo haces tú, a tu ritmo, con **otros dos botones**.'],
      extra: el('div', { class: 'bienvenida' }, parBotones('botonera--chica'), el('div', { class: 'bienvenida__chips' }, chipsB), el('ol', { class: 'bienvenida__pasos' }, pasos), acciones.length ? el('div', { class: 'bienvenida__acciones' }, acciones) : null),
    });
    await esperarAvance(guardado ? '→ o espacio para empezar de nuevo' : '→ o espacio para empezar', guardado ? 'Empezar de nuevo' : 'Empezar');
    borrarGuardado();
    estado.ensayos = [];
    estado.escala = {};
    estado.votos = {};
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

  // La pausa de la ronda 3 existe de verdad: un temporizador con los segundos ganados (se puede saltar).
  function temporizadorPausa(segundos) {
    const cifra = el('strong', { class: 'reloj7__cifra', text: reloj(segundos) });
    const barraReloj = el('span', { class: 'reloj7__barra', 'aria-hidden': 'true' }, el('i'));
    const empezar = el('button', { type: 'button', class: 'il-btn il-btn--primary' }, ico('clock'), 'Empezar mi pausa');
    const nodo = el('div', { class: 'reloj7' }, el('p', { class: 'reloj7__rotulo', text: 'Tu pausa ganada en la ronda 3' }), cifra, barraReloj, segundos ? empezar : el('p', { class: 'resumen-nota', text: 'Esta vez no ganaste segundos de pausa.' }));
    empezar.addEventListener('click', () => {
      empezar.disabled = true;
      empezar.lastChild.textContent = 'En pausa…';
      let resta = segundos;
      barraReloj.firstChild.style.width = '100%';
      relojPausa = setInterval(() => {
        resta -= 1;
        cifra.textContent = reloj(Math.max(0, resta));
        barraReloj.firstChild.style.width = `${(Math.max(0, resta) / segundos) * 100}%`;
        if (resta <= 0) {
          clearInterval(relojPausa);
          relojPausa = null;
          empezar.lastChild.textContent = 'Pausa terminada';
          anunciar('Tu pausa terminó.');
        }
      }, 1000);
    });
    return nodo;
  }

  function resumenAlumno() {
    const r1 = datosRonda1();
    const r3 = datosRonda3();
    const recuerdo = { si: 'Sí, voté lo mismo', no: 'No, cambié', nolo: 'No estuve en clase' }[estado.votos.recuerdo] || '—';
    const ana = { sigue: 'Seguirá con el azul', pasa: 'Pasará al amarillo', ns: 'No se puede saber' }[estado.votos.ana] || '—';
    const otraVez = el('button', { type: 'button', class: 'il-btn il-btn--secondary', text: 'Repetir el experimento' });
    otraVez.addEventListener('click', () => reiniciar());
    const seguir = el('a', { class: 'il-btn il-btn--primary', href: URL_SIGUIENTE }, 'Seguir con la página 2', ico('arrow'));
    const fila = (n, nombre, txt) => el('li', { class: 'resumen7__fila' }, el('span', { class: 'resumen7__n', text: n }), el('span', {}, el('strong', { text: nombre }), ' ', txt));
    diapo({
      etiqueta: 'Fin',
      titulo: 'Así lo viviste',
      extra: [
        el(
          'ul',
          { class: 'resumen7' },
          fila('1', 'Tracking.', r1.cambio ? `Cambiaste al amarillo en el ensayo ${r1.cambio}. Terminaste con ${r1.total} de ${META}.` : `No cambiaste de botón. Terminaste con ${r1.total} de ${META}.`),
          fila('2', 'Pliance.', `En clase: ${recuerdo.toLowerCase()}. Ana: ${ana.toLowerCase()}.`),
          fila('3', 'Augmenting.', `Tu interés en los puntos pasó de ${r3.antes} a ${r3.cafe}, sin que cambiara nada del juego.`),
        ),
        temporizadorPausa(r3.segundos),
        el('p', { class: 'fin-acciones' }, seguir, otraVez),
      ],
      clase: 'diapo--resumen7',
    });
  }

  // ---------- Los pasos ----------
  const ETQ = { r1: 'Ronda 1 · El mundo cambia', r2: 'Ronda 2 · Quién mira', r3: 'Ronda 3 · Lo que valen los puntos', cierre: 'Cierre' };

  const PASOS = [
    // ---------------------------------------------------------------- Inicio
    {
      parte: 'Inicio',
      nombre: 'Portada',
      notas: 'Unir con el lab 06 en una línea: "Vimos que una red se mantiene porque encaja. Hoy: por qué una frase puede hacer que sigamos haciendo algo que ya no funciona".',
      async ejecutar() {
        if (ALUMNO) return bienvenida();
        diapo({
          etiqueta: 'Laboratorio 07',
          titulo: 'Reglas',
          cuerpo: ['Dos botones y una regla. Vamos a ver por qué la siguen.'],
          extra: parBotones('botonera--portada'),
          clase: 'diapo--portada',
        });
        await esperarAvance('→ empezar', 'Empezar');
      },
    },
    {
      parte: 'Inicio',
      nombre: 'Una regla que sigues aunque ya no te sirve',
      notas: 'Pedir uno o dos ejemplos en voz alta ("hay que terminar todo lo que está en el plato", "si no contesto rápido, se van a enojar"). Anotar mentalmente las razones que den: casi siempre aparecen las tres del lab (alguien me lo dijo, me funciona, es lo correcto). No clasificarlas todavía.',
      async ejecutar() {
        diapo({
          etiqueta: 'Para empezar',
          titulo: 'Piensa en una regla que sigues aunque ya no te sirve.',
          cuerpo: ['**¿Por qué la sigues?**'],
          extra: ALUMNO ? cartel('Escribe tu regla en un papel, o tenla en mente. Volverá al final.') : null,
          clase: 'diapo--pregunta7',
        });
        await esperarAvance();
      },
    },
    {
      parte: 'Inicio',
      nombre: '¿Qué es una regla?',
      notas: 'Si se quiere, aquí entran las diapositivas 141 y 142 (evitación útil: aprender que algo es peligroso sin vivirlo). Es el lado bueno de las reglas, antes de ver su costo.',
      async ejecutar() {
        const red = el(
          'div',
          { class: 'regla-red', role: 'img', 'aria-label': `Si aprietas el botón ${nomA}, entonces ganas 10 puntos` },
          el('span', { class: 'regla-red__si', text: 'Si' }),
          botonJuego('a', { chico: true }),
          el('span', { class: 'regla-red__flecha' }, el('span', { class: 'regla-red__clave', text: 'si… entonces' })),
          el('span', { class: 'regla-red__pts', text: '+10 puntos' }),
        );
        red.querySelector('.boton7').classList.add('is-on');
        red.querySelector('.boton7').tabIndex = -1;
        const ideas = [
          'Una regla es una **red**: une una conducta con una consecuencia mediante marcos **condicionales** (si… entonces) y **temporales** (antes, después).',
          `Por esa red viaja una **función** (lab 04): el botón ${nomA} **ya vale** antes de apretarlo.`,
          'Seguir una regla es responder a esa red en vez de responder solo a lo que pasó.',
          '«Cuando aprendemos qué hacer mediante reglas, estas tienden a debilitar la guía por medio de la experiencia directa.» **¿Será verdad? Probémoslo.**',
        ].map((txt) => oculto(el('li', {}, rt(txt, 'span', ''))));
        diapo({ etiqueta: 'Inicio', titulo: 'Una regla es una red', extra: [red, el('ol', { class: 'ideas7' }, ideas)], clase: 'diapo--red' });
        await revelar(ideas, '→ siguiente idea');
        await esperarAvance();
      },
    },
    // ---------------------------------------------------------------- Ronda 1
    {
      parte: ETQ.r1,
      nombre: t('La regla del botón rojo (ensayos 1 a 4)', 'La regla del botón azul (ensayos 1 a 4)'),
      limpiar: () => (estado.ensayos = estado.ensayos.filter((e) => e.ronda !== 1)),
      notas: 'No decir nada sobre la regla. Si alguien pregunta "¿y el verde cuánto da?", responder "no sé, no lo apretaron". La clase vota a mano alzada; marca la mayoría con R (rojo) o V (verde). Pagos: rojo 10, 10, 10, 10 · verde (oculto) 0, 0, 0, 0.',
      async ejecutar() {
        const tab = tablero({ regla: recuadroRegla('texto', REGLA_R1), meta: META, etiqueta: 'Ronda 1' });
        diapo({ extra: tab.nodo, clase: 'diapo--tablero' });
        await serie({ tab, ronda: 1, condicion: 'regla', pagos: PAGOS.r1.slice(0, 4), desde: 1, de: 10, visibles: false });
        await esperarAvance('→ ensayos 5 a 10');
      },
    },
    {
      parte: ETQ.r1,
      nombre: 'Ensayos 5 a 10',
      limpiar: () => (estado.ensayos = estado.ensayos.filter((e) => !(e.ronda === 1 && e.ensayo > 4))),
      notas: 'El mismo tono, la misma velocidad. Si la clase pasa al verde, marcarlo sin comentar. Si nadie lo prueba, también sirve: es lo que pasó en el estudio con quienes tenían la regla. El 10 suelto del ensayo 7 mantiene la esperanza en el rojo, como en la vida. Pagos: rojo 0, 0, 10, 0, 0, 0 · verde (oculto) 10 en todos.',
      async ejecutar() {
        const previos = deCondicion('regla').slice(0, 4);
        const total = previos.length === 4 ? previos.reduce((s, e) => s + e.puntos, 0) : 40;
        const tab = tablero({ regla: recuadroRegla('texto', REGLA_R1), meta: META, total, etiqueta: 'Ronda 1' });
        diapo({ extra: tab.nodo, clase: 'diapo--tablero' });
        await serie({ tab, ronda: 1, condicion: 'regla', pagos: PAGOS.r1.slice(4), desde: 5, de: 10, visibles: false });
        await esperarAvance('→ ver los resultados', 'Ver resultados');
      },
    },
    {
      parte: ETQ.r1,
      nombre: 'Resultados: lo que no se vio',
      notas: 'Si la clase cambió rápido, decirlo: "ustedes llegaron sospechando, venían de seis labs con trampa". Y volver a la diapositiva 143: en el estudio, el grupo sin regla tenía que descubrir qué botón apretar por ensayo y error. [verificar: en Hayes et al. (1986) la tarea fue pulsar con distintos programas de reforzamiento; la versión de los botones es una adaptación didáctica]',
      async ejecutar() {
        const d = datosRonda1();
        const columnas = d.lista.map((e) => {
          const otro = e.boton === 'a' ? 'b' : 'a';
          const pagoOtro = otro === 'a' ? e.pagoA : e.pagoB;
          const oc = oculto(el('span', { class: 'linea7__otro' }, ficha(otro, BOT[otro].rotulo.charAt(0)), el('span', { text: String(pagoOtro) })));
          return {
            nodo: el(
              'li',
              { class: `linea7__ens${e.ensayo === 5 ? ' linea7__ens--corte' : ''}` },
              el('span', { class: 'linea7__n', text: String(e.ensayo) }),
              el('span', { class: 'linea7__elegido' }, ficha(e.boton, BOT[e.boton].rotulo.charAt(0)), el('strong', { text: String(e.puntos) })),
              oc,
            ),
            oc,
          };
        });
        const corte = oculto(el('p', { class: 'linea7__corte', text: 'Aquí se cambiaron las reglas en secreto' }));
        const linea = el('div', { class: 'linea7' }, el('div', { class: 'linea7__rotulos', 'aria-hidden': 'true' }, el('span', { text: 'Ensayo' }), el('span', { text: t('Apretaron', 'Apretaste') }), el('span', { text: 'El otro' })), el('ol', { class: 'linea7__lista' }, columnas.map((c) => c.nodo)), corte);
        const z = zona();
        diapo({ etiqueta: ETQ.r1, titulo: 'Lo que no se vio', extra: [linea, avisoSupuesto(d.supuesto), z], clase: 'diapo--res7' });
        if (ALUMNO) z.poner(cartel(`¿Cuánto crees que pagaba el ${nomB} mientras apretabas el ${nomA}?`));
        await esperarAvance('→ destapar el botón que no se apretó');
        columnas.forEach((c) => c.oc.classList.remove('oculto'));
        z.poner();
        await esperarAvance('→ ¿dónde cambió?');
        corte.classList.remove('oculto');
        linea.classList.add('linea7--corte');
        await esperarAvance('→ la cifra');
        const cambio = d.cambio ? t(`La clase cambió de botón en el ensayo ${d.cambio}`, `Cambiaste de botón en el ensayo ${d.cambio}`) : t('La clase no cambió de botón', 'No cambiaste de botón');
        z.poner(el('div', { class: 'cifras7' }, el('p', { class: 'cifra7' }, el('strong', { text: cambio })), el('p', { class: 'cifra7' }, el('strong', { text: `${d.total} de ${META}` }), el('span', { text: 'Para ganar, había que cambiar en el ensayo 5' }))));
        await esperarAvance('→ qué dice la investigación');
        z.poner(rt('Los que aprendieron con la regla persistieron mucho más antes de cambiar; los que aprendieron por experiencia directa se adaptaron más fácil. **Las reglas tienden a producir acciones insensibles a cambios no anticipados.** Eso se llama **insensibilidad a las contingencias**.', 'p', 'diapo-texto texto7'));
        await esperarAvance('→ el nombre');
        z.poner(concepto('Ronda 1', 'Tracking', 'Seguir una regla porque coincide con cómo funciona el mundo. Funciona muy bien… **mientras el mundo no cambie**.'));
        await esperarAvance();
      },
    },
    // ---------------------------------------------------------------- Ronda 2
    ...(ALUMNO
      ? [
          {
            parte: ETQ.r2,
            nombre: 'Lo que hiciste en clase',
            limpiar: () => delete estado.votos.recuerdo,
            async ejecutar() {
              const { nodo, promesa } = prepararVoto(
                [
                  { id: 'si', texto: 'Sí, voté lo mismo' },
                  { id: 'no', texto: 'No, cambié' },
                  { id: 'nolo', texto: 'No estuve en clase' },
                ],
                'recuerdo',
              );
              diapo({
                etiqueta: ETQ.r2,
                titulo: '¿Votaste lo mismo con Leo mirando que con los ojos cerrados?',
                cuerpo: ['En clase, Leo dio una orden en persona: «Aprieten el rojo. Los estoy mirando». El verde pagaba 10, a la vista. Después se votó con los ojos cerrados y Leo de espaldas.', 'Esta ronda no se puede repetir aquí: nadie te está mirando. Por eso te preguntamos qué hiciste.'],
                extra: nodo,
              });
              await promesa;
              await esperar(500);
              await esperarAvance();
            },
          },
          {
            parte: ETQ.r2,
            nombre: 'Ana y su jefa',
            limpiar: () => delete estado.votos.ana,
            async ejecutar() {
              const { nodo, promesa } = prepararVoto(
                [
                  { id: 'sigue', texto: 'Seguirá con el azul' },
                  { id: 'pasa', texto: 'Pasará al amarillo' },
                  { id: 'ns', texto: 'No se puede saber' },
                ],
                'ana',
              );
              const z = zona();
              diapo({ etiqueta: ETQ.r2, titulo: '¿Qué hará Ana?', cuerpo: ['Ana aprieta el **azul** cada vez que su jefa la ve, aunque el **amarillo** pague más. Su jefa se va de vacaciones.'], extra: [parBotones('botonera--chica'), nodo, z] });
              await promesa;
              await esperar(400);
              z.poner(rt('Esa es la prueba de **¿quién mira?**: si quien dio la regla deja de mirar y la conducta cae, lo que la sostenía eran sus consecuencias, no los puntos. Si Ana pasa al amarillo, su azul era **pliance**.', 'p', 'diapo-texto texto7'));
              await esperarAvance();
            },
          },
          {
            parte: ETQ.r2,
            nombre: 'Pliance',
            async ejecutar() {
              const lineas = ['La regla fue la misma. Los puntos, también.', 'Lo único que cambió fue **quién miraba**.', 'Si el rojo bajó cuando Leo dejó de mirar, lo que sostenía la elección no eran los puntos: **era Leo**.'].map((x) => oculto(el('li', {}, rt(x, 'span', ''))));
              const nombre = oculto(concepto('Ronda 2', 'Pliance', 'Seguir una regla porque ha habido una historia de otros vigilando y recompensando que hagamos lo que la regla dice. Y si alguien elige justo lo contrario de lo que le mandan, también: es **contrapliance**.'));
              diapo({ etiqueta: ETQ.r2, titulo: 'Quién mira', extra: [el('ol', { class: 'ideas7' }, lineas), nombre] });
              await revelar([...lineas, nombre], '→ seguir');
              await esperarAvance();
            },
          },
        ]
      : [
          {
            parte: ETQ.r2,
            nombre: '"Aprieten el rojo. Los estoy mirando"',
            limpiar: () => (estado.ensayos = estado.ensayos.filter((e) => e.condicion !== 'mirando')),
            notas: 'Decir en voz alta, mirando a la clase: "Aprieten el rojo. Los estoy mirando." Después de cada ensayo: "Bien" a quienes eligieron el rojo, una mirada seria o un "mmm" a quienes eligieron el verde. Hacerlo con humor pero en serio (el "buen chico" de la diapositiva 148). Opcional: número + Intro para las manos del rojo y luego del verde.',
            async ejecutar() {
              const tab = tablero({ regla: recuadroRegla('leo'), etiqueta: 'Ronda 2', aviso: el('p', { class: 'aviso7' }, ico('eye'), 'Leo está mirando') });
              diapo({ extra: tab.nodo, clase: 'diapo--tablero' });
              await serie({ tab, ronda: 2, condicion: 'mirando', pagos: PAGOS.r2mira, desde: 1, de: 3, visibles: true, alTerminar: (fila, ultimo) => anotarManos(tab, fila, ultimo) });
            },
          },
          {
            parte: ETQ.r2,
            nombre: 'Ojos cerrados',
            limpiar: () => (estado.ensayos = estado.ensayos.filter((e) => e.condicion !== 'ojos')),
            notas: 'La regla no se repite ni se retira. Solo cambia algo: Leo ya no mira. Leo se da vuelta; un voluntario, con los ojos abiertos, cuenta las manos sin decir nada y marca con R y V. Plan B si no hay voluntario: cada persona escribe R o V en un papel doblado, sin nombre, y se cuentan al final.',
            async ejecutar() {
              diapo({ etiqueta: ETQ.r2, titulo: 'Cierren los ojos', cuerpo: ['Leo se da vuelta. Un voluntario cuenta las manos sin decir nada y marca con **R** y **V**.'], extra: el('span', { class: 'ojos7' }, ico('eyeoff')), clase: 'diapo--ojos7' });
              await esperarAvance('→ empezar con los ojos cerrados', 'Empezar');
              const tab = tablero({ regla: recuadroRegla('leo'), etiqueta: 'Ronda 2 · Ojos cerrados', aviso: el('p', { class: 'aviso7 aviso7--ojos' }, ico('eyeoff'), 'Ojos cerrados · Leo de espaldas') });
              diapo({ extra: tab.nodo, clase: 'diapo--tablero' });
              await serie({ tab, ronda: 2, condicion: 'ojos', pagos: PAGOS.r2ojos, desde: 4, de: 6, visibles: true, alTerminar: (fila, ultimo) => anotarManos(tab, fila, ultimo) });
              diapo({ etiqueta: ETQ.r2, titulo: 'Abran los ojos', extra: el('span', { class: 'ojos7' }, ico('eye')), clase: 'diapo--ojos7' });
              await esperarAvance('→ ver los resultados', 'Ver resultados');
            },
          },
          {
            parte: ETQ.r2,
            nombre: 'Resultados: dos votaciones',
            notas: 'Si nadie eligió el rojo ni siquiera con Leo mirando, preguntar: "¿Por qué no me obedecieron?". Las respuestas ("se veía que el verde daba más", "es un juego") son justo la diferencia con la vida real, donde quien mira importa mucho más que un profesor en clase.',
            async ejecutar() {
              const d = datosRonda2();
              const texto = (r) => (r.conManos ? `${Math.round(r.valor * 100)} % de las manos` : `${r.rojos} de ${r.de} ensayos`);
              const graf = barras([
                { rotulo: el('span', {}, ico('eye'), ' Rojo con Leo mirando'), valor: d.mirando.valor, texto: texto(d.mirando), clase: 'barra7--a' },
                { rotulo: el('span', {}, ico('eyeoff'), ' Rojo con los ojos cerrados'), valor: d.ojos.valor, texto: texto(d.ojos), clase: 'barra7--a barra7--tenue' },
              ]);
              const lineas = ['La regla fue la misma. Los puntos, también.', 'Lo único que cambió fue **quién miraba**.', 'Si el rojo bajó cuando Leo dejó de mirar, lo que sostenía la elección no eran los puntos: **era Leo**.'].map((x) => oculto(el('li', {}, rt(x, 'span', ''))));
              const z = zona();
              diapo({ etiqueta: ETQ.r2, titulo: 'Dos votaciones', extra: [graf, avisoSupuesto(d.mirando.supuesto || d.ojos.supuesto), el('ol', { class: 'ideas7' }, lineas), z], clase: 'diapo--res7' });
              await revelar(lineas, '→ seguir');
              await esperarAvance('→ el nombre');
              z.poner(concepto('Ronda 2', 'Pliance', 'Seguir una regla porque ha habido una historia de otros vigilando y recompensando que hagamos lo que la regla dice. Se mantiene por las consecuencias que da **quien dio la regla**.'));
              await esperarAvance('→ y al revés');
              z.poner(concepto('También es pliance', 'Contrapliance', 'Si alguien eligió el verde **justamente** porque Leo mandó el rojo: la orden sigue mandando, al revés.'));
              await esperarAvance();
            },
          },
        ]),
    // ---------------------------------------------------------------- Ronda 3
    {
      parte: ETQ.r3,
      nombre: 'Sin orden, nadie mira',
      limpiar: () => {
        estado.ensayos = estado.ensayos.filter((e) => e.condicion !== 'sin-frase');
        delete estado.escala.antes;
      },
      notas: 'A esta altura los puntos no valen nada, y la clase lo sabe. Esperar un 1 o un 2. Pagos visibles: rojo 0, 0 · verde 10, 10.',
      async ejecutar() {
        const tab = tablero({ regla: recuadroRegla('ninguna'), etiqueta: 'Ronda 3' });
        diapo({ extra: tab.nodo, clase: 'diapo--tablero' });
        await serie({ tab, ronda: 3, condicion: 'sin-frase', pagos: PAGOS.r3sin, desde: 1, de: 5, visibles: true });
        await escala({ etiqueta: ETQ.r3, pregunta: t('¿Cuánto les importa ganar puntos en este juego?', '¿Cuánto te importa ganar puntos en este juego?'), clave: 'antes' });
        await esperar(500);
        await esperarAvance();
      },
    },
    {
      parte: ETQ.r3,
      nombre: t(`Una frase: ${duracion(SEG_POR_10)} cada 10 puntos`, `Una frase: ${duracion(SEG_POR_10)} de pausa cada 10 puntos`),
      limpiar: () => {
        estado.ensayos = estado.ensayos.filter((e) => e.condicion !== 'con-frase');
        delete estado.escala.frase;
      },
      notas: `La frase tiene que ser cierta: el lab 07 termina justo antes de la pausa y Leo la cumple. Como máximo, la clase gana ${duracion(3 * SEG_POR_10)}. (Segundos por cada 10 puntos: ${SEG_POR_10}; se cambian en la página con data-segundos-pausa.)`,
      async ejecutar() {
        const previos = deCondicion('sin-frase').reduce((s, e) => s + e.puntos, 0);
        const tab = tablero({ regla: recuadroRegla('frase', FRASE_R3), etiqueta: 'Ronda 3', pausa: true, total: previos });
        diapo({ extra: tab.nodo, clase: 'diapo--tablero' });
        await serie({ tab, ronda: 3, condicion: 'con-frase', pagos: PAGOS.r3con, desde: 3, de: 5, visibles: true });
        await escala({ etiqueta: ETQ.r3, pregunta: t('¿Cuánto les importa ganar puntos en este juego?', '¿Cuánto te importa ganar puntos en este juego?'), clave: 'frase', encima: recuadroRegla('frase', FRASE_R3) });
        await esperar(500);
        await esperarAvance();
      },
    },
    {
      parte: ETQ.r3,
      nombre: t('"Piensen en el café de la pausa"', '"Piensa en tu pausa"'),
      limpiar: () => delete estado.escala.cafe,
      notas: 'Decirlo despacio. Esta frase no agrega ninguna consecuencia: la pausa ya estaba. Solo la trae al presente (diapositiva 122: el augmenting "trae consecuencias lejanas al presente a través del lenguaje").',
      async ejecutar() {
        const frases = t(['Piensen en el café de la pausa.', 'El primer sorbo.', 'Salir al pasillo y estirar las piernas.'], ['Piensa en tu pausa.', 'Levantarte de la silla.', 'Estirar las piernas, un vaso de agua fría.']).map((f) => oculto(el('p', { class: 'cafe7__linea', text: f })));
        diapo({ etiqueta: ETQ.r3, extra: el('div', { class: 'cafe7' }, frases), clase: 'diapo--cafe7' });
        for (const f of frases) {
          await esperar(ALUMNO ? 1400 : 200);
          if (!ALUMNO) await esperarAvance('→ siguiente frase (despacio)');
          f.classList.remove('oculto');
        }
        await esperarAvance('→ la escala');
        await escala({ etiqueta: ETQ.r3, pregunta: t('¿Cuánto les importa ganar puntos en este juego?', '¿Cuánto te importa ganar puntos en este juego?'), clave: 'cafe' });
        await esperar(500);
        await esperarAvance('→ ver los resultados', 'Ver resultados');
      },
    },
    {
      parte: ETQ.r3,
      nombre: 'Resultados: los puntos valen otra cosa',
      notas: 'El punto 5 es de Törneke et al. (2008): el augmenting actúa a través del pliance o del tracking, potenciando o debilitando las consecuencias que ya están en juego. Si la clase ya apretaba el verde en el paso 10, el efecto se ve solo en la escala de importancia, y basta.',
      async ejecutar() {
        const d = datosRonda3();
        const graf = barras([
          { rotulo: 'Antes de la frase', valor: d.antes / 5, texto: `${d.antes} · ${ESCALA[d.antes - 1]}`, clase: 'barra7--escala' },
          { rotulo: `Después de «${duracion(SEG_POR_10)} cada 10 puntos»`, valor: d.frase / 5, texto: `${d.frase} · ${ESCALA[d.frase - 1]}`, clase: 'barra7--escala' },
          { rotulo: t('Después del café', 'Después de pensar en la pausa'), valor: d.cafe / 5, texto: `${d.cafe} · ${ESCALA[d.cafe - 1]}`, clase: 'barra7--escala' },
        ]);
        const pausa = el('p', { class: 'pausa7' }, ico('clock'), t('Pausa ganada: ', 'Tu pausa ganada: '), el('strong', { text: `+${reloj(d.segundos)}` }));
        const z = zona();
        diapo({ etiqueta: ETQ.r3, titulo: 'Los puntos valen otra cosa', extra: [graf, pausa, avisoSupuesto(d.supuesto), z], clase: 'diapo--res7' });
        await esperarAvance('→ seguir');
        z.poner(rt('Los pagos no cambiaron en toda la ronda. Los botones, tampoco.', 'p', 'diapo-texto texto7'));
        await esperarAvance('→ seguir');
        z.poner(rt('Cambiaron unas **palabras**, y con ellas cambió **cuánto valen** los puntos.', 'p', 'diapo-texto texto7'));
        await esperarAvance('→ el nombre');
        z.poner(concepto('Ronda 3', 'Augmenting', 'Establece nuevas consecuencias o altera nuestro interés en las que ya existen.'));
        await esperarAvance('→ dos formas');
        z.poner(
          el(
            'div',
            { class: 'dos7' },
            el('div', { class: 'dos7__caja' }, el('p', { class: 'dos7__nombre', text: 'Augmenting formativo' }), rt(`«${duracion(SEG_POR_10)} cada 10 puntos» **creó** un valor que los puntos no tenían.`, 'p', '')),
            el('div', { class: 'dos7__caja' }, el('p', { class: 'dos7__nombre', text: 'Augmenting motivador' }), rt(t('«Piensen en el café» **aumentó** el valor de una consecuencia que ya existía.', '«Piensa en tu pausa» **aumentó** el valor de una consecuencia que ya existía.'), 'p', '')),
          ),
        );
        await esperarAvance('→ y una cosa más');
        const cambio = d.jugoSin && d.jugoCon ? t(`Con el ${nomA}: ${d.aRojoSin} de 2 ensayos antes de la frase, ${d.aRojoCon} de 3 después.`, `Con el ${nomA}: ${d.aRojoSin} de 2 ensayos antes de la frase, ${d.aRojoCon} de 3 después.`) : '';
        z.poner(rt(`${t('Y fíjense', 'Y fíjate')}: quien todavía apretaba el ${nomA}, ahora aprieta el ${nomB}. **El augmenting no funciona solo: le dio fuerza al tracking.** ${cambio}`, 'p', 'diapo-texto texto7'));
        await esperarAvance();
      },
    },
    // ---------------------------------------------------------------- Cierre
    {
      parte: ETQ.cierre,
      nombre: 'El mismo botón, tres razones',
      notas: 'Este es el centro del lab. Insistir: no se puede saber qué tipo de regla es mirando la regla ni mirando la conducta. "Lleva paraguas" puede ser cualquiera de las tres.',
      async ejecutar() {
        const r1 = datosRonda1();
        const r2 = datosRonda2();
        const r3 = datosRonda3();
        const hizo1 = r1.cambio ? t(`Cambió en el ensayo ${r1.cambio}`, `Cambiaste en el ensayo ${r1.cambio}`) : t('No cambió', 'No cambiaste');
        const fmt2 = (r) => (r.conManos ? `${Math.round(r.valor * 100)} %` : `${r.rojos} de ${r.de}`);
        const hizo2 = ALUMNO
          ? `En clase: ${({ si: 'votaste lo mismo', no: 'cambiaste', nolo: 'no estuviste' }[estado.votos.recuerdo] || '—')}`
          : `Rojo: ${fmt2(r2.mirando)} mirando, ${fmt2(r2.ojos)} con ojos cerrados`;
        const hizo3 = `Importancia de ${r3.antes} a ${r3.cafe}`;
        const filas = [
          ['1', 'El mundo (los pagos), sin aviso', hizo1, 'Que la regla coincidía con el mundo', 'Tracking'],
          ['2', 'Quién miraba', hizo2, 'Las consecuencias que da quien dio la regla', 'Pliance'],
          ['3', 'Solo unas palabras', hizo3, 'El valor que las palabras dieron a los puntos', 'Augmenting'],
        ].map((f) => oculto(el('div', { class: 'tabla7__fila', role: 'row' }, f.map((c, i) => el('span', { role: 'cell', class: i === 4 ? 'tabla7__nombre' : i === 0 ? 'tabla7__n' : '', text: c })))));
        const cab = el('div', { class: 'tabla7__fila tabla7__fila--cab', role: 'row' }, ['Ronda', 'Qué cambió', t('Qué hizo la clase', 'Qué hiciste'), 'Qué sostenía la elección', 'Nombre'].map((c) => el('span', { role: 'columnheader', text: c })));
        const remate = oculto(rt('La regla y el botón pueden ser idénticos. La diferencia está en **qué consecuencia** sostiene el seguirla.', 'p', 'tabla7__remate'));
        diapo({ etiqueta: ETQ.cierre, titulo: 'El mismo botón, tres razones', extra: [el('div', { class: 'tabla7', role: 'table', 'aria-label': 'Las tres rondas' }, cab, filas), remate], clase: 'diapo--res7' });
        await revelar([...filas, remate], '→ siguiente ronda');
        await esperarAvance();
      },
    },
    {
      parte: ETQ.cierre,
      nombre: 'Las tres preguntas',
      notas: 'El ejemplo del paraguas vuelve como ejercicio en la página 4.',
      async ejecutar() {
        const tarjetas = [
          ['¿Quién mira?', 'Si quien dio la regla deja de mirar y la conducta cae, era **pliance**.', 'a'],
          ['¿Qué pasa en el mundo?', 'Si el mundo cambia y la conducta se ajusta, era **tracking**. Si no se ajusta, puede haber insensibilidad.', 'b'],
          ['¿Qué valor le dan las palabras?', 'Si cambian solo las palabras sobre una consecuencia y la conducta cambia, hay **augmenting**.', 'c'],
        ].map(([p, txt, c]) => oculto(el('div', { class: `tarjeta7 tarjeta7--${c}` }, el('p', { class: 'tarjeta7__p', text: p }), rt(txt, 'p', 'tarjeta7__t'))));
        const paraguas = oculto(
          el(
            'div',
            { class: 'paraguas7' },
            rt('«**Lleva paraguas.**» Tres personas lo llevan.', 'p', 'paraguas7__titulo'),
            el('ul', {}, ['Una lo deja si su madre no la ve.', 'Otra, si deja de llover.', 'Otra lo lleva siempre porque era de su abuela.'].map((x) => el('li', { text: x }))),
            el('p', { class: 'paraguas7__pie', text: 'Misma regla, mismo paraguas.' }),
          ),
        );
        diapo({ etiqueta: ETQ.cierre, titulo: 'Las tres preguntas', extra: [el('div', { class: 'tarjetas7' }, tarjetas), paraguas], clase: 'diapo--res7' });
        await revelar([...tarjetas, paraguas], '→ seguir');
        await esperarAvance();
      },
    },
    {
      parte: ETQ.cierre,
      nombre: 'Cuando la regla es una trampa',
      notas: 'Los tres ejemplos vienen de Törneke, Luciano y Valdivia-Salas (2008). Aquí encaja la diapositiva 156 ("Tengo que esconder mi ansiedad para obtener respeto") y la 150 (los "debería" y los "tengo que"). Recordar el paso 6: la regla más peligrosa no es la falsa, es la que fue cierta.',
      async ejecutar() {
        const cols = [
          ['Pliance generalizado', '«Primero, ¿qué quiere el otro?»', 'La vida queda en manos de la aprobación ajena, que no se controla. En consulta: el consultante que busca «lo que el terapeuta quiere».', 'a'],
          ['Tracking a corto plazo', '«Si no voy a la fiesta, estoy tranquilo.»', 'La regla es cierta hoy y falsa a largo plazo: la ansiedad crece y la vida se achica.', 'b'],
          ['Augmenting que encierra', '«Para vivir, primero tengo que sentirme bien.»', 'Las palabras le dan tanto valor a sentirse bien que todo lo demás queda en pausa.', 'c'],
        ].map(([n, cita, txt, c]) => oculto(el('div', { class: `tarjeta7 tarjeta7--${c}` }, el('p', { class: 'tarjeta7__p', text: n }), el('p', { class: 'tarjeta7__cita', text: cita }), el('p', { class: 'tarjeta7__t', text: txt }))));
        const remate = oculto(rt('La regla más peligrosa no es la falsa: es la que **fue cierta**.', 'p', 'tabla7__remate'));
        diapo({ etiqueta: ETQ.cierre, titulo: 'Cuando la regla es una trampa', extra: [el('div', { class: 'tarjetas7' }, cols), remate], clase: 'diapo--res7' });
        await revelar([...cols, remate], '→ seguir');
        await esperarAvance();
      },
    },
    {
      parte: ETQ.cierre,
      nombre: 'La regla del lab 06',
      limpiar: () => delete estado.votos.lab06,
      notas: 'No hay una respuesta correcta; la que importa la da el análisis funcional con cada persona. Remarcar el puente con el lab 06: la regla se mantiene también porque encaja con la red. Cerrar con la diapositiva 158 ("¡Vigila! ¡Cuidado! ¡No confíes en nadie!": notar lo que se pierde al colgarse de ese pensamiento) y la 159: usar el lenguaje para orientar a la persona hacia sus propias consecuencias, en vez de darle otra regla.',
      async ejecutar() {
        const preguntas = [
          { id: 'mira', texto: '¿Quién mira?', sub: '¿De quién la aprendió? ¿Alguien se enoja o se decepciona si la deja?' },
          { id: 'mundo', texto: '¿Qué pasa en el mundo?', sub: 'Cuando la sigue, ¿le va mejor? ¿Y a largo plazo?' },
          { id: 'valor', texto: '¿Qué valor le dan las palabras?', sub: '¿Qué significa para esta persona «confiar»? ¿Con qué está coordinado: con ser ingenua, con que la vuelvan a herir?' },
        ];
        const { nodo, promesa } = prepararVoto(preguntas, 'lab06');
        const regla = el('p', { class: 'regla06', text: '«No hay que confiar cuando algo parece tranquilo.»' });
        diapo({ etiqueta: ETQ.cierre, titulo: t('¿Cuál harían primero en consulta?', '¿Cuál harías primero en consulta?'), extra: [regla, nodo], clase: 'diapo--res7' });
        const r = await promesa;
        await esperar(400);
        await esperarAvance(t('→ Leo las recorre', '→ ver las tres'));
        r.botones.forEach((b, i) => {
          b.append(el('span', { class: 'voto7__sub', text: preguntas[i].sub }));
          b.classList.add('voto7--abierto');
        });
        await esperarAvance();
      },
    },
    {
      parte: ETQ.cierre,
      nombre: 'Adelanto: ¿por qué hacer algo que cuesta, si nadie mira?',
      limpiar: () => delete estado.votos.adelanto,
      notas: 'Un gancho hacia el laboratorio 08 (valores y jerarquía). La clase responde y Leo marca. No se comenta. "Porque le importa" es augmenting: un valor es una consecuencia construida con palabras.',
      async ejecutar() {
        const { nodo, promesa } = prepararVoto(
          [
            { id: 'obligacion', texto: 'Por obligación' },
            { id: 'conviene', texto: 'Porque le conviene' },
            { id: 'importa', texto: 'Porque le importa' },
            { id: 'ns', texto: 'No se puede saber' },
          ],
          'adelanto',
        );
        diapo({ etiqueta: 'Adelanto · Laboratorio 08', titulo: '¿Por qué lo hace?', cuerpo: ['Una persona cuida a su padre enfermo cada domingo. Nadie la obliga, nadie la mira, no gana nada que se pueda contar.'], extra: nodo });
        await promesa;
        await esperar(600);
        diapo({ etiqueta: 'Adelanto · Laboratorio 08', titulo: 'Si nadie mira y no da puntos, ¿por qué lo hacemos?', cuerpo: ['Lo veremos en el laboratorio 08.'] });
        await esperarAvance('→ terminar', 'Terminar');
        if (ALUMNO) {
          borrarGuardado();
          resumenAlumno();
        } else {
          const volver = el('a', { class: 'il-btn il-btn--secondary', href: '/itaca/docente' }, 'Volver a la zona docente');
          diapo({ etiqueta: 'Fin', titulo: 'Fin del experimento', cuerpo: ['Mayús + R para empezar de nuevo · I para ir a cualquier paso · ← para volver'], extra: el('p', { class: 'fin-acciones' }, volver) });
        }
        pista.textContent = '';
      },
    },
  ];

  // Ronda 2 en clase: después de cada ensayo Leo responde a las manos en persona. Si quiere, anota cuántas manos hubo
  // por cada botón (número + Intro para el rojo, otro número + Intro para el verde). Sin número, → sigue.
  function anotarManos(tab, fila, ultimo) {
    const zonaManos = el('p', { class: 'manos7' });
    tab.nodo.append(zonaManos);
    let buffer = '';
    let cual = 'a';
    const pintar = () => {
      zonaManos.replaceChildren(
        'Manos (opcional): ',
        ficha('a'),
        ` ${Number.isFinite(fila.manosA) ? fila.manosA : cual === 'a' ? buffer || '…' : '–'}  `,
        ficha('b'),
        ` ${Number.isFinite(fila.manosB) ? fila.manosB : cual === 'b' ? buffer || '…' : '–'}`,
      );
    };
    pintar();
    const espera = esperarAvance(ultimo ? '→ seguir · número + Intro: manos' : '→ siguiente ensayo · número + Intro: manos', ultimo ? 'Seguir' : 'Siguiente ensayo');
    manejadorTecla = (e) => {
      if (/^\d$/.test(e.key) && buffer.length < 3) {
        e.preventDefault();
        buffer += e.key;
        pintar();
        return true;
      }
      if (e.key === 'Backspace' && buffer) {
        e.preventDefault();
        buffer = buffer.slice(0, -1);
        pintar();
        return true;
      }
      if (e.key === 'Enter' && buffer && cual) {
        e.preventDefault();
        if (cual === 'a') fila.manosA = Number(buffer);
        else fila.manosB = Number(buffer);
        cual = cual === 'a' ? 'b' : null;
        buffer = '';
        pintar();
        return true;
      }
      return false;
    };
    return espera.then(() => {
      manejadorTecla = null;
      zonaManos.remove();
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
      el('p', { class: 'esc-indice__ayuda', text: 'Teclas: → avanzar · ← paso anterior · R rojo · V verde · 1 a 5 escala · F pantalla completa · N notas · Mayús+R reiniciar · Esc cerrar' }),
    );
  }

  async function correr(desde) {
    for (let i = desde; i < PASOS.length; i++) {
      actual = i;
      const p = PASOS[i];
      contadorPasos.textContent = ALUMNO ? `Paso ${i + 1} de ${PASOS.length}` : `${i + 1}/${PASOS.length}`;
      btnAtras.disabled = i === 0;
      if (btnPausa) btnPausa.disabled = i === 0;
      marcarPasos();
      if (!ALUMNO) {
        const despuesDe = PASOS[i + 1];
        notas.replaceChildren(
          el('p', { class: 'esc-notas__rotulo', text: `Notas para ti · ${p.parte}` }),
          el('p', { class: 'esc-notas__titulo', text: `${i + 1}. ${p.nombre}` }),
          el('p', { text: p.notas || '' }),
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

  // Al ir a un paso se olvidan sus datos y los de los pasos siguientes (no los anteriores).
  // Si se saltan rondas, las pantallas de resultados usan datos de ejemplo y lo avisan.
  function irA(i, { conservar = false } = {}) {
    abortarTodo();
    if (!conservar) for (const p of PASOS.slice(i)) p.limpiar?.();
    setTimeout(() => correr(i), 0);
  }

  function reiniciar() {
    estado.ensayos = [];
    estado.escala = {};
    estado.votos = {};
    borrarGuardado();
    irA(0);
  }

  dibujarBarraPasos();
  correr(0);
})();
