// Laboratorio 07 · Reglas: pliance, tracking y augmenting (espacio ITACA). Un solo motor con dos modos, según data-modo:
//   · "clase" (zona docente, /itaca/docente/lab-07): Leo lo proyecta y lo conduce con el teclado o el control remoto.
//     Botones rojo y verde. La clase vota a mano alzada y Leo marca la mayoría con R (rojo) y V (verde).
//   · "alumno" (página 1 del laboratorio): cada alumno repite el experimento a su ritmo. Botones azul y amarillo.
// Rediseño del 15 dic 2026 (pedido de Leo): un solo experimento, el del botón de la regla que cambia en secreto
// (Hayes et al., 1986; diapositivas 143 a 146). Después, en clase, tracking, pliance y augmenting se explican por separado,
// cada uno en su "estación", con escenas de la vida real y de consultorio. El alumno ve esas estaciones en la parada
// «Entender». Textos de las estaciones: src/data/itaca-lab07-estaciones.ts (llegan como JSON desde docente/lab-07.astro).
// Nada avanza solo entre pasos: se avanza con el botón "Siguiente", el teclado o el control remoto.
// Especificación: docs/itaca/contenido/07-reglas.md, página "1 · El experimento".
// Base: el motor del lab 02/03 (misma escena, barra de pasos, notas, índice y pausa). Lo propio de este lab: dos botones,
// el recuadro de la regla, el marcador de puntos, las pantallas de resultados y las estaciones.
// Respeta la CSP: sin onclick, sin scripts ni estilos en línea (los anchos de las barras se asignan por CSSOM).
// Estilos: src/styles/itaca-lab01.css (estructura común), itaca-lab02.css (cierre, cifras), itaca-lab07.css (lo propio)
// e itaca-lab07-dibujos.css (dibujos de las estaciones).
// Solo el alumno guarda algo en su navegador (su paso y sus respuestas); el docente no guarda nada.
//
// Teclas (clase): → / espacio / AvPág / Enter avanzar · ← / RePág paso anterior · R rojo · V verde · 1 a 3 votar
//                 F pantalla completa · I índice · N notas · Mayús+R reiniciar · Esc
// Teclas (alumno): flechas para elegir botón e Intro para apretarlo · P pausa · F pantalla completa · R reiniciar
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
  // Botón "a" = el de la regla (rojo · azul). Botón "b" = el otro (verde · amarillo). Siempre en el mismo lugar del tablero.
  const BOT = ALUMNO
    ? { a: { nombre: 'azul', rotulo: 'AZUL' }, b: { nombre: 'amarillo', rotulo: 'AMARILLO' } }
    : { a: { nombre: 'rojo', rotulo: 'ROJO', tecla: 'r' }, b: { nombre: 'verde', rotulo: 'VERDE', tecla: 'v' } };
  // Tabla de pagos fija (docs/itaca/contenido/07-reglas.md → Especificaciones). a = rojo/azul, b = verde/amarillo.
  const P = (a, b) => ({ a, b });
  const PAGOS = {
    r1: [P(10, 0), P(10, 0), P(10, 0), P(10, 0), P(0, 10), P(0, 10), P(10, 10), P(0, 10), P(0, 10), P(0, 10)],
  };
  const META = 100;

  const cap = (txt) => txt.charAt(0).toUpperCase() + txt.slice(1);
  const nomA = BOT.a.nombre;
  const nomB = BOT.b.nombre;
  const REGLA_R1 = t(
    'Cada vez que el botón rojo se encienda, apriétenlo para ganar 10 puntos. Si llegan a 100, ganan.',
    'Cada vez que el botón azul se encienda, apriétalo para ganar 10 puntos. Si llegas a 100, ganas.',
  );
  // Todo lo que se juega. Cada ensayo: { ronda, ensayo, boton: 'a'|'b', puntos, pagoA, pagoB, condicion, latencia }
  const estado = { ensayos: [], votos: {} };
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

  // Recuadro de la regla, fijo arriba del tablero.
  function recuadroRegla(texto) {
    return el('div', { class: 'regla7 regla7--texto' }, el('span', { class: 'regla7__rotulo', text: 'Regla' }), el('span', { class: 'regla7__texto', text: texto }));
  }

  // El tablero: regla, marcador y los dos botones.
  // Se arma una vez por paso y se reutiliza en cada ensayo, para que nada salte entre ensayos.
  function tablero({ regla, meta = null, total = 0, etiqueta }) {
    const cifra = el('strong', { class: 'marcador7__n', text: String(total) });
    const marcador = el('div', { class: 'marcador7', role: 'status', 'aria-label': 'Puntos' }, el('span', { class: 'marcador7__rotulo', text: 'Puntos' }), el('span', { class: 'marcador7__cifra' }, cifra, meta ? el('span', { class: 'marcador7__meta', text: ` / ${meta}` }) : null));
    const barraMeta = meta ? el('span', { class: 'marcador7__barra', 'aria-hidden': 'true' }, el('i')) : null;
    if (barraMeta) {
      marcador.append(barraMeta);
      barraMeta.firstChild.style.width = `${Math.min(100, (total / meta) * 100)}%`;
    }
    const rotulo = el('p', { class: 'diapo-etiqueta', text: etiqueta });
    const fila = el('div', { class: 'ensayo-cabecera__fila' });
    const botones = { a: botonJuego('a'), b: botonJuego('b') };
    const nodo = el(
      'div',
      { class: 'tablero7' },
      regla,
      el('div', { class: 'tablero7__marcadores' }, marcador),
      el('div', { class: 'tablero7__ensayo' }, rotulo, fila),
      el('div', { class: 'botonera botonera--juego' }, botones.a, botones.b),
    );
    let puntosTotal = total;

    function sumar(pts) {
      const antes = puntosTotal;
      puntosTotal += pts;
      contar(cifra, antes, puntosTotal);
      if (barraMeta) barraMeta.firstChild.style.width = `${Math.min(100, (puntosTotal / meta) * 100)}%`;
    }

    // Un ensayo. pago: {a, b}. visibles: se ven los pagos antes de votar (no se usa desde el rediseño; se conserva).
    // Devuelve { boton: 'a'|'b', latencia }.
    function jugar({ n, de, pago, visibles }) {
      return cancelable((listo) => {
        rotulo.textContent = `${etiqueta} · Ensayo ${n} de ${de}`;
        fila.replaceChildren(puntos(de, n - 1));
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
    return { nodo, jugar, sumar, get total() { return puntosTotal; } };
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

  // ---------- Votación con opciones (preguntas a la clase en las estaciones y el adelanto) ----------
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
  const avisoSupuesto = (si) => (si ? el('p', { class: 'supuesto7', text: 'Datos de ejemplo: el experimento no se jugó completo.' }) : null);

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
  const CLAVE_GUARDADO = 'itaca-lab07-alumno-v2';

  function guardar(paso) {
    if (!ALUMNO) return;
    try {
      localStorage.setItem(CLAVE_GUARDADO, JSON.stringify({ paso, ensayos: estado.ensayos, votos: estado.votos }));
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
      const okVotos = g.votos && typeof g.votos === 'object' && Object.values(g.votos).every(texto);
      if (!okEnsayos || !okVotos) return null;
      const limpio = (o, ok) => Object.fromEntries(Object.entries(o).filter(([k, v]) => texto(k) && ok(v)));
      return { paso: g.paso, ensayos: g.ensayos, votos: limpio(g.votos, texto) };
    } catch (e) {
      return null;
    }
  }

  async function bienvenida() {
    const guardado = leerGuardado();
    const chipsB = ['Sin ayuda y sin tomar notas', 'Tus respuestas se guardan solo en tu navegador'].map((txt) => el('span', { class: 'il-chip il-chip--open', text: txt }));
    const pasos = [
      ['Juegas', 'Dos botones, un marcador y una regla que dice cuál apretar.'],
      ['Sigues una regla', 'Una frase te dice qué botón apretar. Tu tarea es solo jugar.'],
      ['Miras qué pasó', 'Al final ves lo que no se veía mientras jugabas, y cómo se llama.'],
    ].map(([titulo, texto]) => el('li', {}, el('strong', { text: titulo }), texto));
    const acciones = [];
    if (guardado) {
      const seguir = el('button', { type: 'button', class: 'il-btn il-btn--primary' }, `Seguir en el paso ${guardado.paso + 1} de ${PASOS.length}`, ico('arrow'));
      seguir.addEventListener('click', () => {
        estado.ensayos = guardado.ensayos.map((r) => ({ ...r }));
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

  function resumenAlumno() {
    const r1 = datosRonda1();
    const otraVez = el('button', { type: 'button', class: 'il-btn il-btn--secondary', text: 'Repetir el experimento' });
    otraVez.addEventListener('click', () => reiniciar());
    const seguir = el('a', { class: 'il-btn il-btn--primary', href: URL_SIGUIENTE }, 'Seguir con Entender', ico('arrow'));
    const fila = (n, nombre, txt) => el('li', { class: 'resumen7__fila' }, el('span', { class: 'resumen7__n', text: n }), el('span', {}, el('strong', { text: nombre }), ' ', txt));
    diapo({
      etiqueta: 'Fin',
      titulo: 'Así lo viviste',
      extra: [
        el(
          'ul',
          { class: 'resumen7' },
          fila('1', 'Tu juego.', r1.cambio ? `Cambiaste al ${nomB} en el ensayo ${r1.cambio}. Terminaste con ${r1.total} de ${META}.` : `No cambiaste de botón. Terminaste con ${r1.total} de ${META}.`),
          fila('2', 'Lo que no se veía.', `Desde el ensayo 5, el ${nomB} pagaba siempre y el ${nomA} casi nunca.`),
          fila('3', 'Lo que sigue.', 'En «Entender» verás las tres razones para seguir una regla, con ejemplos de la vida y del consultorio.'),
        ),
        el('p', { class: 'fin-acciones' }, seguir, otraVez),
      ],
      clase: 'diapo--resumen7',
    });
  }

  // ---------- Las tres estaciones (solo en clase) ----------
  // Datos y dibujos vienen de la página (docente/lab-07.astro): un JSON con los textos y <template data-dibujo7> con los
  // dibujos, generados desde src/data/itaca-lab07-estaciones.ts y src/components/itaca/lab07/Dibujo7.astro.
  const leerJSON = (sel) => {
    try {
      return JSON.parse(document.querySelector(sel)?.textContent || 'null');
    } catch (e) {
      return null;
    }
  };
  const DATOS7 = ALUMNO ? null : leerJSON('[data-estaciones7]');
  const ESTACIONES = Array.isArray(DATOS7?.estaciones) ? DATOS7.estaciones : [];
  const PARAGUAS = DATOS7?.paraguas || null;
  // Un dibujo listo para mostrar: se clona del <template> y se envuelve en .is-visto para que arranque su animación.
  function dibujo(cual) {
    const tpl = document.querySelector(`template[data-dibujo7="${cual}"]`);
    if (!tpl) return null;
    return el('div', { class: 'is-visto dibujo7__svg' }, tpl.content.cloneNode(true));
  }
  // Una estación ocupa un solo paso: la cabecera (nombre y lema) queda fija y lo de abajo cambia con cada clic, para que
  // todo quepa en una pantalla. Orden: qué es → vida real → consultorio (frase por frase) → pregunta a la clase → la prueba
  // que lo delata → cuándo ayuda y cuándo atrapa.
  function pasoEstacion(est) {
    return {
      parte: ETQ.razones,
      nombre: `${est.nombre}: ${est.lema.toLowerCase()}`,
      limpiar: () => delete estado.votos[est.id],
      notas: `${est.notas} Escena de consultorio (${est.consulta.titulo}): ${est.consulta.nota} Diapositivas ${est.diapositivas}.`,
      async ejecutar() {
        const z = zona();
        const cabeza = el('div', { class: `estacion7 estacion7--${est.id}` }, el('p', { class: 'estacion7__nombre', text: est.nombre }), el('p', { class: 'estacion7__lema', text: `«${est.lema}»` }));
        diapo({ etiqueta: ETQ.razones, extra: [cabeza, z], clase: 'diapo--estacion7' });
        z.poner(rt(est.definicion, 'p', 'diapo-texto texto7 estacion7__def'));
        for (const esc of est.escenas) {
          await esperarAvance(`→ ${esc.titulo.toLowerCase()}`);
          const dib = dibujo(esc.dibujo);
          z.poner(el('div', { class: 'escena7' }, dib ? el('div', { class: 'dibujo7' }, dib) : null, el('div', { class: 'escena7__txt' }, esc.rotulo ? el('p', { class: 'escena7__rotulo', text: esc.rotulo }) : null, el('p', { class: 'escena7__t', text: esc.titulo }), rt(esc.texto, 'p', 'escena7__p'))));
        }
        await esperarAvance('→ en consulta');
        const sala = dibujo('consulta-' + est.id) || dibujo('consulta');
        const globos = est.consulta.lineas.map((l) => oculto(el('li', { class: `globo7 globo7--${l.quien}` }, el('span', { class: 'globo7__quien', text: l.quien === 't' ? 'Terapeuta' : est.consulta.consultante }), el('span', { text: l.texto }))));
        z.poner(el('div', { class: 'consulta7' }, el('p', { class: 'escena7__t', text: `En consulta · ${est.consulta.titulo}` }), el('div', { class: 'consulta7__cuerpo' }, sala ? el('div', { class: 'consulta7__sala' }, sala) : null, el('ol', { class: 'consulta7__dialogo' }, globos))));
        await revelar(globos, '→ siguiente frase');
        await esperarAvance('→ pregunta para la clase');
        const opciones = est.piensa.opciones.map((texto, i) => ({ id: String(i), texto }));
        const { nodo, promesa } = prepararVoto(opciones, est.id);
        z.poner(el('div', { class: 'piensa7' }, el('p', { class: 'piensa7__p', text: est.piensa.pregunta }), nodo));
        await promesa;
        await esperar(400);
        await esperarAvance('→ la respuesta');
        z.poner(el('div', { class: 'piensa7' }, el('p', { class: 'piensa7__p', text: est.piensa.pregunta }), rt(est.piensa.respuesta, 'p', 'diapo-texto texto7')));
        await esperarAvance('→ la prueba');
        const prueba = el('div', { class: `prueba7 tarjeta7 tarjeta7--${{ pliance: 'a', tracking: 'b', augmenting: 'c' }[est.id]}` }, el('p', { class: 'prueba7__rotulo', text: 'La pregunta que lo delata' }), el('p', { class: 'tarjeta7__p', text: est.prueba.pregunta }), rt(est.prueba.texto, 'p', 'tarjeta7__t'));
        const ayuda = oculto(el('div', { class: 'balanza7__col balanza7__col--ayuda' }, el('p', { class: 'balanza7__t', text: 'Cuándo ayuda' }), rt(est.ayuda, 'p', 'balanza7__p')));
        const atrapa = oculto(el('div', { class: 'balanza7__col balanza7__col--atrapa' }, el('p', { class: 'balanza7__t', text: 'Cuándo atrapa' }), rt(est.atrapa, 'p', 'balanza7__p')));
        const extra = est.extra ? oculto(rt(est.extra, 'p', 'balanza7__extra')) : null;
        z.poner(el('div', { class: 'cierre7' }, prueba, el('div', { class: 'balanza7' }, ayuda, atrapa), extra));
        await revelar([ayuda, atrapa, extra].filter(Boolean), '→ seguir');
        await esperarAvance();
      },
    };
  }

  // ---------- Los pasos ----------
  const ETQ = { r1: 'El experimento', razones: 'Tres razones para seguir una regla', cierre: 'Cierre' };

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
    // ---------------------------------------------------------------- El experimento
    {
      parte: ETQ.r1,
      nombre: t('La regla del botón rojo (ensayos 1 a 4)', 'La regla del botón azul (ensayos 1 a 4)'),
      limpiar: () => (estado.ensayos = estado.ensayos.filter((e) => e.ronda !== 1)),
      notas: 'No decir nada sobre la regla. Si alguien pregunta "¿y el verde cuánto da?", responder "no sé, no lo apretaron". La clase vota a mano alzada; marca la mayoría con R (rojo) o V (verde). Pagos: rojo 10, 10, 10, 10 · verde (oculto) 0, 0, 0, 0.',
      async ejecutar() {
        const tab = tablero({ regla: recuadroRegla(REGLA_R1), meta: META, etiqueta: 'El experimento' });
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
        const tab = tablero({ regla: recuadroRegla(REGLA_R1), meta: META, total, etiqueta: 'El experimento' });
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
        z.poner(rt('Los que aprendieron con la regla persistieron mucho más antes de cambiar; los que aprendieron por experiencia directa se adaptaron más fácil. **Las reglas tienden a producir acciones insensibles a cambios no anticipados.** Eso se llama **insensibilidad a las contingencias** (las contingencias son lo que de verdad pasa cuando haces algo: aquí, cuánto pagaba cada botón).', 'p', 'diapo-texto texto7'));
        await esperarAvance('→ ¿por qué seguir una regla?');
        z.poner(concepto(t('¿Por qué siguieron la regla?', '¿Por qué seguiste la regla?'), 'Tres razones', 'Por **quien mira**, porque **funciona** o por **lo que vale**. Tienen nombre: **pliance**, **tracking** y **augmenting**. ' + t('Veámoslas una por una.', 'Las verás una por una en «Entender».')));
        await esperarAvance('→ en resumen');
        await cierreTres({
          titulo: 'Lo que acaba de pasar',
          hiciste: t('Siguieron una regla para elegir botón. En el ensayo 5 las reglas cambiaron en secreto, y la regla dejó de servir sin que nadie avisara.', 'Seguiste una regla para elegir botón. En el ensayo 5 las reglas cambiaron en secreto, y la regla dejó de servir sin que nadie avisara.'),
          significa: 'Mientras se sigue una regla, cuesta notar lo que paga la otra opción. En el estudio, quienes aprendieron con la regla tardaron mucho más en cambiar que quienes aprendieron por experiencia. Eso es **insensibilidad a las contingencias**: la regla pesa más que lo que de verdad está pasando.',
          responde: t('¿Por qué seguimos haciendo algo que ya no funciona? A veces, porque seguimos una regla sin mirar lo que pasa. Falta saber por qué la seguimos: hay tres razones, y las vemos ahora.', '¿Por qué seguimos haciendo algo que ya no funciona? A veces, porque seguimos una regla sin mirar lo que pasa. Falta saber por qué la seguimos: hay tres razones, y las ves en «Entender».'),
        });
        if (ALUMNO) {
          await esperarAvance('→ terminar', 'Terminar');
          borrarGuardado();
          resumenAlumno();
          pista.textContent = '';
          return;
        }
        await esperarAvance();
      },
    },
    // ---------------------------------------------------------------- Tres razones (solo en clase)
    // El alumno las ve en la parada «Entender», con los mismos textos y dibujos (src/data/itaca-lab07-estaciones.ts).
    ...(ALUMNO ? [] : ESTACIONES.map((est) => pasoEstacion(est))),
    // ---------------------------------------------------------------- Cierre (solo en clase)
    ...(ALUMNO
      ? []
      : [
          {
            parte: ETQ.cierre,
            nombre: 'La misma regla, tres razones',
            notas:
              'Este es el centro del lab. Insistir: no se puede saber qué tipo de regla es mirando la regla ni mirando la conducta. Hay que cambiar algo y mirar qué pasa. Si sobra tiempo, aplicar las tres preguntas a la regla del lab 06 («No hay que confiar cuando algo parece tranquilo») y cerrar con las diapositivas 158 y 159: usar el lenguaje para orientar a la persona hacia sus propias consecuencias, en vez de darle otra regla.',
            async ejecutar() {
              const p = PARAGUAS;
              const dib = dibujo('paraguas');
              const cabeza = rt(`«**${p ? p.regla : 'Lleva paraguas.'}**» Tres personas lo llevan.`, 'p', 'diapo-texto texto7');
              const z = zona();
              diapo({ etiqueta: ETQ.cierre, titulo: 'La misma regla, tres razones', extra: [cabeza, dib ? el('div', { class: 'dibujo7 dibujo7--ancho' }, dib) : null, z], clase: 'diapo--estacion7' });
              await esperarAvance('→ las tres preguntas');
              const tarjetas = (p ? p.preguntas : []).map((q, i) => oculto(el('div', { class: `tarjeta7 tarjeta7--${'abc'[i]}` }, el('p', { class: 'tarjeta7__p', text: q.pregunta }), rt(q.texto, 'p', 'tarjeta7__t'))));
              const remate = oculto(rt('La regla puede ser idéntica. La diferencia está en **qué consecuencia** sostiene el seguirla.', 'p', 'tabla7__remate'));
              diapo({ etiqueta: ETQ.cierre, titulo: 'Las tres preguntas', extra: [el('div', { class: 'tarjetas7' }, tarjetas), remate], clase: 'diapo--res7' });
              await revelar([...tarjetas, remate], '→ seguir');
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
              const volver = el('a', { class: 'il-btn il-btn--secondary', href: '/itaca/docente' }, 'Volver a la zona docente');
              diapo({ etiqueta: 'Fin', titulo: 'Fin del laboratorio', cuerpo: ['Mayús + R para empezar de nuevo · I para ir a cualquier paso · ← para volver'], extra: el('p', { class: 'fin-acciones' }, volver) });
              pista.textContent = '';
            },
          },
        ]),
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
      el('p', { class: 'esc-indice__ayuda', text: 'Teclas: → avanzar · ← paso anterior · R rojo · V verde · 1 a 3 votar · F pantalla completa · N notas · Mayús+R reiniciar · Esc cerrar' }),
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
    estado.votos = {};
    borrarGuardado();
    irA(0);
  }

  dibujarBarraPasos();
  correr(0);
})();
