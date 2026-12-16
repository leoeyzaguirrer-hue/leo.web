// Laboratorio 04 · Transformación de funciones (espacio ITACA). Un solo motor con dos modos, según data-modo:
//   · "clase" (zona docente, /itaca/docente/lab-04): Leo lo proyecta y lo conduce con el teclado o el control remoto.
//   · "alumno" (página 1 del laboratorio): cada alumno lo repite a su ritmo, con otras figuras y otros nombres.
// Lo nuevo de este laboratorio: un sonido molesto real, generado con Web Audio (sin archivo), siempre con un destello.
// Solo avanza solo la secuencia del paso 7 (BRIM suena), que se inicia con un clic y se detiene con ←.
// Especificación: docs/itaca/contenido/04-transformacion.md, página "1 · El experimento" (16 pasos y notas de desarrollo).
// Base: motor del lab 03 (public/js/itaca-lab03-experimento.js), que a su vez sigue al del lab 02.
// Respeta la CSP: sin onclick, sin scripts ni estilos en línea (los estilos se asignan por CSSOM).
// Estilos: src/styles/itaca-lab01.css (estructura común), itaca-lab02.css (frases) e itaca-lab04.css (lo propio de este laboratorio).
// Solo el alumno guarda algo en su navegador (su paso, sus respuestas y si apagó el sonido); el docente no guarda nada.
//
// Teclas: → / espacio / AvPág / Enter avanzar · ← / RePág paso anterior · 1 a 5 elegir · S probar el sonido (paso 3)
//         M silenciar o activar el sonido · F pantalla completa · I índice · N notas · P pausa (alumno) · R reiniciar · Esc cerrar.
(() => {
  'use strict';

  const escena = document.querySelector('[data-lab04]');
  if (!escena) return;

  const ALUMNO = escena.dataset.modo === 'alumno';
  const t = (clase, alumno) => (ALUMNO ? alumno : clase);
  const SVGNS = 'http://www.w3.org/2000/svg';
  const ABORT = Symbol('abort');

  // ---------- Estímulos ----------
  // Seis figuras abstractas del mismo tamaño, distintas entre sí, sin parecido con señales ni signos conocidos.
  // Lo único que las distingue es su relación con la que suena. Formas provisionales (las definitivas, en Claude Design).
  // rol: suena (experiencia directa) · mas · menos · igual · opuesta · control (aparece en la parte 2, nunca suena).
  const ROLES = ['suena', 'mas', 'menos', 'igual', 'opuesta', 'control'];
  const FORMAS = {
    ondas: { d: 'M5 13 Q12.5 6 20 13 Q27.5 20 35 13 V27 Q27.5 34 20 27 Q12.5 20 5 27 Z', desc: 'de bordes ondulados' },
    hexagono: { d: 'M20 3.5 L35 12 V28 L20 36.5 L5 28 V12 Z', desc: 'de seis lados' },
    capsula: { d: 'M9.5 30.5 Q3.5 24.5 9.5 18.5 L18.5 9.5 Q24.5 3.5 30.5 9.5 Q36.5 15.5 30.5 21.5 L21.5 30.5 Q15.5 36.5 9.5 30.5 Z', desc: 'alargada e inclinada' },
    anillo: { d: 'M20 4.5 A15.5 15.5 0 1 1 19.99 4.5 Z M20 12.5 A7.5 7.5 0 1 0 20.01 12.5 Z', desc: 'en forma de anillo', par: true },
    trapecio: { d: 'M11 7 H29 L36 33 H4 Z', desc: 'más ancha abajo' },
    nube: { d: 'M9 30 Q3 30 3.5 23.5 Q4.5 17 11 17.5 Q12.5 8.5 21 8.5 Q29.5 9 30.5 17 Q37 17.5 36.5 24 Q36 30 30 30 Z', desc: 'de borde abultado' },
    lazo: { d: 'M4 9 Q20 22 36 9 V31 Q20 18 4 31 Z', desc: 'de lados curvos que se cruzan' },
    medio: { d: 'M4 30 Q4 8 20 8 Q36 8 36 30 Z', desc: 'de borde redondo arriba y recto abajo' },
    puntas: { d: 'M20 3.5 Q24 16 36.5 20 Q24 24 20 36.5 Q16 24 3.5 20 Q16 16 20 3.5 Z', desc: 'de cuatro puntas curvas' },
    mancha: { d: 'M20 4 Q32 2 36 14 Q40 28 28 35 Q16 40 8 30 Q0 18 10 9 Q14 5 20 4 Z', desc: 'irregular y redondeada' },
    puerta: { d: 'M6 7 H34 V33 H24 V23 H16 V33 H6 Z', desc: 'con una muesca abajo' },
    rombo: { d: 'M20 4 L36 20 L20 36 L4 20 Z', desc: 'de cuatro lados inclinados' },
  };
  const CFG = ALUMNO
    ? {
        nombres: { suena: 'GROL', mas: 'PISK', menos: 'DUMA', igual: 'LEFO', opuesta: 'RANU', control: 'MIZE' },
        formas: { suena: 'lazo', mas: 'medio', menos: 'puntas', igual: 'mancha', opuesta: 'puerta', control: 'rombo' },
      }
    : {
        nombres: { suena: 'BRIM', mas: 'FOLT', menos: 'HOSK', igual: 'KESU', opuesta: 'VUNE', control: 'TELU' },
        formas: { suena: 'ondas', mas: 'hexagono', menos: 'capsula', igual: 'anillo', opuesta: 'trapecio', control: 'nube' },
      };
  const NOM = CFG.nombres;
  const S = NOM.suena;
  // Relación con la que suena: frase (para las frases y el gráfico) y rótulo corto (para el diagrama).
  const RELACION = {
    suena: { frase: 'la que sonó', corto: '' },
    mas: { frase: `es más que ${S}`, corto: 'más que' },
    menos: { frase: `es menos que ${S}`, corto: 'menos que' },
    igual: { frase: `es igual a ${S}`, corto: 'igual a' },
    opuesta: { frase: `es lo opuesto de ${S}`, corto: 'lo opuesto de' },
    control: { frase: 'sin relación', corto: 'sin relación' },
  };
  // Orden de los resultados (paso 11): de la que menos debería molestar a la que más.
  const ORDEN_RESULTADOS = ['opuesta', 'control', 'menos', 'suena', 'igual', 'mas'];
  const ROTULO_BARRA = { opuesta: 'lo opuesto', control: 'sin relación', menos: 'menos que', suena: 'la que sonó', igual: 'igual a', mas: 'más que' };
  const ESCALA = [
    [1, 'Nada'],
    [2, 'Poco'],
    [3, 'Algo'],
    [4, 'Bastante'],
    [5, 'Muchísimo'],
  ];
  const estado = { registro: [], sonidoProbado: false };

  // ---------- Íconos ----------
  const ICONOS = {
    check: ['m5 12.5 4.5 4.5L19 7.5'],
    x: ['M6 6l12 12', 'M18 6 6 18'],
    arrow: ['M5 12h14', 'm13 6 6 6-6 6'],
    pause: ['M8 5v14', 'M16 5v14'],
    expand: ['M4 9V4h5', 'M20 9V4h-5', 'M4 15v5h5', 'M20 15v5h-5'],
    list: ['M9 6h11', 'M9 12h11', 'M9 18h11', 'M4.5 6h.01', 'M4.5 12h.01', 'M4.5 18h.01'],
    note: ['M5 4h14v16H5z', 'M9 9h6', 'M9 13h6'],
    sonido: ['M4 9.5h3.5L12 5.5v13l-4.5-4H4z', 'M15.5 9a4 4 0 0 1 0 6', 'M18 6.5a7.5 7.5 0 0 1 0 11'],
    mudo: ['M4 9.5h3.5L12 5.5v13l-4.5-4H4z', 'm16 9.5 5 5', 'm21 9.5-5 5'],
    play: ['M8 5.5v13l10-6.5z'],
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
  const entre = (min, max) => min + Math.random() * (max - min);

  // ---------- Figuras y nombres ----------
  const descripcion = (rol) => `figura ${FORMAS[CFG.formas[rol]].desc}, ${NOM[rol]}`;
  function trazo(rol, clase = '') {
    const f = FORMAS[CFG.formas[rol]];
    return svg('path', { d: f.d, class: `forma4 forma4--${rol} ${clase}`.trim(), 'fill-rule': f.par ? 'evenodd' : 'nonzero' });
  }
  // Una figura con su nombre debajo. Todas del mismo tamaño (lo da la clase fig4--*, no la figura).
  function figura(rol, clase = '', conNombre = true) {
    const s = svg('svg', { viewBox: '0 0 40 40', class: 'fig4__forma', 'aria-hidden': 'true', focusable: 'false' });
    s.append(trazo(rol));
    return el('span', { class: `fig4 ${clase}`.trim(), role: 'img', 'aria-label': descripcion(rol) }, s, conNombre ? el('span', { class: `fig4__nombre nom4 nom4--${rol}`, text: NOM[rol] }) : null);
  }
  // El nombre de una figura dentro de una frase: una pastilla con el color de su figura.
  const nombre = (rol) => el('span', { class: `nom4 nom4--${rol}`, text: NOM[rol] });
  // partes: '#rol' = nombre de una figura · otro texto = tal cual.
  function frase4(partes, clase = '') {
    const nodos = [];
    partes.forEach((p, i) => {
      if (i && !/^[.,…?]$/.test(p)) nodos.push(' ');
      nodos.push(p.startsWith('#') ? nombre(p.slice(1)) : p);
    });
    const alt = partes.map((p) => (p.startsWith('#') ? NOM[p.slice(1)] : p)).join(' ').replace(/ ([.,…?])/g, '$1');
    return el('span', { class: `frase4 ${clase}`.trim(), 'aria-label': alt }, nodos);
  }
  const FRASES_ORDEN = [
    { rol: 'mas', partes: ['#mas', 'es', '**más**', 'que', '#suena', '.'] },
    { rol: 'menos', partes: ['#menos', 'es', '**menos**', 'que', '#suena', '.'] },
    { rol: 'igual', partes: ['#igual', 'es', '**igual**', 'a', '#suena', '.'] },
    { rol: 'opuesta', partes: ['#opuesta', 'es', '**lo opuesto**', 'de', '#suena', '.'] },
    { rol: 'control', partes: ['#control', 'no tiene relación con', '#suena', '.'] },
  ];
  // Frase del orden: como frase4, pero las palabras marcadas como **x** (la clave) van en negrita.
  function fraseOrden(partes, clase = '') {
    const n = frase4(partes.map((p) => p.replace(/\*\*/g, '')), clase);
    const nodos = [];
    partes.forEach((p, i) => {
      if (i && !/^[.,…?]$/.test(p)) nodos.push(' ');
      if (p.startsWith('#')) nodos.push(nombre(p.slice(1)));
      else if (p.startsWith('**')) nodos.push(el('strong', { class: 'clave4', text: p.replace(/\*\*/g, '') }));
      else nodos.push(p);
    });
    n.replaceChildren(...nodos);
    return n;
  }

  // ---------- Sonido (Web Audio) y destello ----------
  // Un tono disonante (dos ondas a medio tono de distancia) con un poco de ruido, 0,7 s, con subida y bajada suaves
  // para que no «pique» en los parlantes. El navegador exige un gesto antes de sonar: el contexto se crea o reanuda
  // en el primer clic o tecla (probar el sonido, Siguiente, Empezar).
  const audio = { ctx: null, volumen: 40, activo: true, sonando: new Set() };
  const PREF_SONIDO = 'itaca-lab04-sonido';
  if (ALUMNO) {
    try {
      const p = JSON.parse(localStorage.getItem(PREF_SONIDO));
      if (p && typeof p.activo === 'boolean' && Number.isFinite(p.volumen)) {
        audio.activo = p.activo;
        audio.volumen = Math.min(100, Math.max(5, p.volumen));
      }
    } catch (e) {
      /* sin almacenamiento */
    }
  }
  function guardarSonido() {
    if (!ALUMNO) return;
    try {
      localStorage.setItem(PREF_SONIDO, JSON.stringify({ activo: audio.activo, volumen: audio.volumen }));
    } catch (e) {
      /* sin almacenamiento */
    }
  }
  function prepararAudio() {
    try {
      if (!audio.ctx) {
        const AC = window.AudioContext || window.webkitAudioContext;
        if (!AC) return null;
        audio.ctx = new AC();
      }
      if (audio.ctx.state === 'suspended') audio.ctx.resume();
    } catch (e) {
      return null;
    }
    return audio.ctx;
  }
  let ruido = null;
  function bufferRuido(ctx) {
    if (ruido && ruido.sampleRate === ctx.sampleRate) return ruido;
    const largo = Math.floor(ctx.sampleRate * 0.8);
    ruido = ctx.createBuffer(1, largo, ctx.sampleRate);
    const datos = ruido.getChannelData(0);
    for (let i = 0; i < largo; i++) datos[i] = Math.random() * 2 - 1;
    return ruido;
  }
  function tocarSonido() {
    if (!audio.activo) return;
    const ctx = prepararAudio();
    if (!ctx) return;
    const t0 = ctx.currentTime + 0.02;
    const dur = 0.7;
    const pico = 0.32 * (audio.volumen / 100) ** 2;
    const salida = ctx.createGain();
    salida.gain.setValueAtTime(0, t0);
    salida.gain.linearRampToValueAtTime(pico, t0 + 0.05);
    salida.gain.setValueAtTime(pico, t0 + dur - 0.18);
    salida.gain.linearRampToValueAtTime(0, t0 + dur);
    const filtro = ctx.createBiquadFilter();
    filtro.type = 'lowpass';
    filtro.frequency.value = 3200;
    filtro.connect(salida);
    salida.connect(ctx.destination);
    const fuentes = [];
    for (const [tipo, f, g] of [['sawtooth', 392, 0.5], ['sawtooth', 415.3, 0.5], ['square', 587, 0.16]]) {
      const o = ctx.createOscillator();
      const og = ctx.createGain();
      o.type = tipo;
      o.frequency.setValueAtTime(f, t0);
      o.frequency.linearRampToValueAtTime(f * 1.03, t0 + dur);
      og.gain.value = g;
      o.connect(og).connect(filtro);
      fuentes.push(o);
    }
    const n = ctx.createBufferSource();
    n.buffer = bufferRuido(ctx);
    const banda = ctx.createBiquadFilter();
    banda.type = 'bandpass';
    banda.frequency.value = 2400;
    banda.Q.value = 0.9;
    const ng = ctx.createGain();
    ng.gain.value = 0.35;
    n.connect(banda).connect(ng).connect(filtro);
    fuentes.push(n);
    const sonido = { salida, fuentes };
    audio.sonando.add(sonido);
    fuentes.forEach((f) => {
      f.start(t0);
      f.stop(t0 + dur + 0.05);
    });
    fuentes[0].onended = () => {
      audio.sonando.delete(sonido);
      salida.disconnect();
    };
  }
  function callarTodo() {
    if (!audio.ctx) return;
    const ahora = audio.ctx.currentTime;
    for (const s of audio.sonando) {
      try {
        s.salida.gain.cancelScheduledValues(ahora);
        s.salida.gain.setValueAtTime(s.salida.gain.value, ahora);
        s.salida.gain.linearRampToValueAtTime(0, ahora + 0.04);
        s.fuentes.forEach((f) => f.stop(ahora + 0.05));
      } catch (e) {
        /* ya se detuvo */
      }
    }
    audio.sonando.clear();
  }
  // El destello acompaña siempre al sonido (y lo reemplaza si el sonido está apagado). Con «reducir movimiento»
  // no parpadea: el borde de la escena cambia de color mientras dura el sonido.
  const destelloCapa = el('div', { class: 'destello4', 'aria-hidden': 'true' });
  let destelloId = 0;
  function destello() {
    destelloCapa.classList.remove('destello4--on');
    void destelloCapa.offsetWidth;
    destelloCapa.classList.add('destello4--on');
    clearTimeout(destelloId);
    destelloId = setTimeout(() => destelloCapa.classList.remove('destello4--on'), 800);
  }
  function sonar() {
    tocarSonido();
    destello();
  }

  // ---------- Esqueleto de la escena ----------
  const emblema = escena.querySelector('[data-emblema] svg')?.cloneNode(true) || null;
  const URL_SIGUIENTE = escena.dataset.siguiente || '/itaca';
  const PREF_NOTAS = 'itaca-lab01-notas';

  const soltarFoco = (e) => {
    if (e.detail > 0) e.currentTarget.blur();
  };
  const boton = (texto, tecla, accion, icono) => {
    const b = el('button', { type: 'button', class: 'esc-btn', 'aria-keyshortcuts': tecla }, icono ? ico(icono) : null, el('span', { text: texto }));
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
  const btnSonido = boton('Sonido', 'M', () => alternarSonido(), 'sonido');
  btnSonido.classList.add('esc-btn--sonido');
  const barra = el(
    'div',
    { class: 'esc-barra' },
    el('p', { class: 'esc-titulo' }, emblema, el('span', { class: 'esc-titulo__texto' }, el('span', { class: 'esc-lab', text: 'Laboratorio 04 de 09' }), el('span', { class: 'esc-nombre', text: 'Transformación de funciones' }))),
    el('div', { class: 'esc-acciones' }, btnSonido, btnIndice, btnNotas, btnPausa, escena.requestFullscreen ? btnPantalla : null),
  );
  const lienzo = el('div', { class: 'esc-lienzo', 'aria-live': 'polite' });
  const notas = el('aside', { class: 'esc-notas', 'aria-label': 'Notas para quien presenta' });
  const indice = el('nav', { class: 'esc-indice', hidden: true, 'aria-label': 'Índice de pasos' });
  const cuerpo = el('div', { class: 'esc-cuerpo' }, lienzo, ALUMNO ? null : notas);
  const pista = el('span', { class: 'esc-pista' });
  const mudo = el('span', { class: 'esc-mudo', hidden: true, title: 'Sonido apagado (M para activarlo)' }, ico('mudo'), el('span', { text: 'Sin sonido' }));
  const btnAtras = el('button', { type: 'button', class: 'esc-icono esc-icono--atras', 'aria-label': 'Paso anterior', 'aria-keyshortcuts': 'ArrowLeft', title: 'Paso anterior (←)' }, ico('arrow'));
  btnAtras.addEventListener('click', (e) => {
    soltarFoco(e);
    irA(Math.max(0, actual - 1));
  });
  const textoSiguiente = el('span', { text: 'Siguiente' });
  const btnSiguiente = el('button', { type: 'button', class: 'esc-siguiente', hidden: true }, textoSiguiente, ico('arrow'));
  btnSiguiente.addEventListener('click', () => avanzar());
  const pie = el('div', { class: 'esc-pie' }, el('div', { class: 'esc-pie__izq' }, btnAtras, contadorPasos, mudo), pista, btnSiguiente);
  escena.replaceChildren(barra, barraPasos, cuerpo, pie, indice, destelloCapa);

  // Los controles de sonido que hay en pantalla (paso 3) se actualizan junto con el botón de la barra.
  const avisosSonido = new Set();
  function aplicarSonido() {
    btnSonido.setAttribute('aria-pressed', String(!audio.activo));
    btnSonido.querySelector('span').textContent = audio.activo ? 'Sonido' : 'Sin sonido';
    btnSonido.querySelector('svg').replaceWith(ico(audio.activo ? 'sonido' : 'mudo'));
    mudo.hidden = audio.activo;
    escena.classList.toggle('esc--mudo', !audio.activo);
    avisosSonido.forEach((f) => f());
  }
  function alternarSonido() {
    audio.activo = !audio.activo;
    if (!audio.activo) callarTodo();
    guardarSonido();
    aplicarSonido();
  }
  aplicarSonido();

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
    callarTodo();
    destelloCapa.classList.remove('destello4--on');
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
    prepararAudio(); // cada avance es un gesto: el sonido queda listo para la secuencia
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
    // El control de volumen usa sus propias flechas.
    if (e.target instanceof HTMLInputElement) return;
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
    else if (l === 'm') alternarSonido();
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
      { class: 'puntos', 'aria-label': `${hechos + 1} de ${total}` },
      Array.from({ length: total }, (_, i) => el('li', { class: i < hechos ? 'punto punto--hecho' : i === hechos ? 'punto punto--actual' : 'punto' })),
    );
  }
  function marcar(btn, ok) {
    btn.append(el('span', { class: 'opcion-marca', 'aria-hidden': 'true' }, ico(ok ? 'check' : 'x')));
  }
  function mensaje(nodo, ok, texto) {
    nodo.replaceChildren(el('div', { class: `il-feedback il-feedback--${ok ? 'ok' : 'error'}` }, ico(ok ? 'check' : 'x'), el('span', { text: texto })));
  }

  // Espera una elección entre botones (teclas 1 a n). Devuelve { i, latencia }.
  function esperarEleccion(botones) {
    return cancelable((listo) => {
      const inicio = performance.now();
      let respondido = false;
      function elegir(i) {
        if (respondido) return;
        respondido = true;
        manejadorTecla = null;
        botones.forEach((b) => (b.disabled = true));
        listo({ i, latencia: performance.now() - inicio });
      }
      botones.forEach((b, i) => b.addEventListener('click', () => elegir(i)));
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
  const botonOpcion = (contenido, i, clase = 'opcion opcion--texto') =>
    el('button', { type: 'button', class: clase, 'aria-keyshortcuts': String(i + 1) }, contenido, el('span', { class: 'opcion-tecla', text: String(i + 1) }));

  // ---------- El diagrama del orden (pasos 5, 6 y 8) ----------
  // La que suena en el centro; «más» arriba, «menos» abajo, «igual» al lado, «opuesta» en el otro extremo y el control aparte.
  const POS = {
    suena: { x: 350, y: 250 },
    mas: { x: 350, y: 66 },
    menos: { x: 350, y: 434 },
    igual: { x: 585, y: 250 },
    opuesta: { x: 115, y: 250 },
    control: { x: 610, y: 444 },
  };
  const R = 40; // media figura para ubicar líneas y nombres (lienzo de 700 × 540)
  const RF = 47; // media figura dibujada
  const LINEAS = {
    mas: { x1: 350, y1: 194, x2: 350, y2: 138, tx: 362, ty: 176, ancla: 'start' },
    menos: { x1: 350, y1: 332, x2: 350, y2: 382, tx: 362, ty: 360, ancla: 'start' },
    igual: { x1: 406, y1: 250, x2: 530, y2: 250, tx: 467, ty: 238, ancla: 'middle' },
    opuesta: { x1: 294, y1: 250, x2: 170, y2: 250, tx: 232, ty: 238, ancla: 'middle' },
  };
  function diagramaOrden({ todo = false } = {}) {
    const s = svg('svg', { viewBox: '55 -18 630 548', class: 'diag4', role: 'img', 'aria-label': `${S} en el centro. ${NOM.mas} es más que ${S}, ${NOM.menos} es menos, ${NOM.igual} es igual y ${NOM.opuesta} es lo opuesto. ${NOM.control} no tiene relación con ${S}.` });
    const capaL = svg('g');
    const capaN = svg('g');
    s.append(capaL, capaN);
    const mapa = new Map();
    for (const [rol, l] of Object.entries(LINEAS)) {
      const g = svg('g', { class: `diag4__rel diag4__rel--${rol}${todo ? '' : ' oculto-red'}` });
      g.append(svg('line', { x1: l.x1, y1: l.y1, x2: l.x2, y2: l.y2, pathLength: 1, class: 'diag4__linea' }));
      const tx = svg('text', { x: l.tx, y: l.ty, 'text-anchor': l.ancla, class: 'diag4__rotulo' });
      tx.textContent = RELACION[rol].corto;
      g.append(tx);
      capaL.append(g);
      mapa.set(`l:${rol}`, g);
    }
    for (const rol of ROLES) {
      const p = POS[rol];
      const g = svg('g', { class: `diag4__nodo diag4__nodo--${rol}${todo || rol === 'suena' ? '' : ' oculto-red'}` });
      const dentro = svg('g', { class: 'diag4__entra' });
      if (rol === 'control') dentro.append(svg('circle', { cx: p.x, cy: p.y, r: R + 14, class: 'diag4__aparte' }));
      const f = svg('g', { transform: `translate(${p.x - RF} ${p.y - RF}) scale(${(2 * RF) / 40})` }); // se dibuja un poco más grande que R: se ve desde el fondo del aula
      f.append(trazo(rol));
      dentro.append(f);
      const w = NOM[rol].length * 15 + 26;
      const ny = rol === 'mas' ? p.y - R - 22 : p.y + R + 22;
      dentro.append(svg('rect', { x: p.x - w / 2, y: ny - 15, width: w, height: 30, rx: 15, class: `diag4__pastilla diag4__pastilla--${rol}` }));
      const tx = svg('text', { x: p.x, y: ny + 6, 'text-anchor': 'middle', class: 'diag4__nombre' });
      tx.textContent = NOM[rol];
      dentro.append(tx);
      g.append(dentro);
      capaN.append(g);
      mapa.set(`n:${rol}`, g);
    }
    // Marcas del paso 8: ícono de sonido en la que sonó y «?» en las demás.
    function insignia(rol, contenido, clase) {
      const p = POS[rol];
      // En la que sonó, la insignia va arriba a la izquierda para no tapar el rótulo «más que».
      const cx = rol === 'suena' ? p.x - 50 : rol === 'opuesta' ? p.x - R - 8 : p.x + R + 8;
      const cy = rol === 'suena' ? p.y - 66 : p.y - R - (rol === 'mas' ? -6 : 4);
      const g = svg('g', { class: `diag4__insignia ${clase}` });
      g.append(svg('circle', { cx, cy, r: 19 }));
      if (contenido === '?') {
        const tx = svg('text', { x: cx, y: cy + 8, 'text-anchor': 'middle' });
        tx.textContent = '?';
        g.append(tx);
      } else {
        const ic = svg('g', { transform: `translate(${cx - 12} ${cy - 12})`, class: 'diag4__ico' });
        for (const d of ICONOS.sonido) ic.append(svg('path', { d }));
        g.append(ic);
      }
      capaN.append(g);
    }
    return {
      svg: s,
      mostrar(rol) {
        mapa.get(`n:${rol}`)?.classList.remove('oculto-red');
        mapa.get(`l:${rol}`)?.classList.remove('oculto-red');
      },
      marcas() {
        insignia('suena', 'sonido', 'diag4__insignia--sonido');
        ROLES.filter((r) => r !== 'suena').forEach((r) => insignia(r, '?', 'diag4__insignia--duda'));
      },
    };
  }

  // ---------- Gráfico de barras (pasos 11 y 12) ----------
  // datos: [{ rol, nivel }] en el orden en que aparecieron.
  function graficoBarras(datos, clase = '') {
    const columnas = new Map();
    const nodos = datos.map(({ rol, nivel }) => {
      const relleno = el('span', { class: `barra4__relleno barra4__relleno--${rol}` });
      relleno.style.height = `${(nivel / 5) * 100}%`;
      const col = el(
        'div',
        { class: `barra4 barra4--${rol}`, role: 'listitem', 'aria-label': `${NOM[rol]}: ${nivel} de 5` },
        el('span', { class: 'barra4__rel oculto', text: ROTULO_BARRA[rol] }),
        el('span', { class: 'barra4__valor', text: String(nivel) }),
        el('span', { class: 'barra4__pista' }, relleno, rol === 'suena' ? el('span', { class: 'barra4__sonido', title: 'La única que sonó' }, ico('sonido')) : null),
        figura(rol, 'fig4--barra'),
      );
      columnas.set(rol, col);
      return col;
    });
    const caja = el('div', { class: `barras4 ${clase}`.trim(), role: 'list' }, nodos);
    return {
      nodo: caja,
      columnas,
      // Reordena las barras con una transición (FLIP): cada una se desliza a su nuevo lugar.
      reordenar(orden) {
        const antes = new Map([...columnas].map(([r, c]) => [r, c.getBoundingClientRect().left]));
        orden.forEach((rol, i) => columnas.get(rol) && (columnas.get(rol).style.order = String(i + 1)));
        for (const [rol, c] of columnas) {
          const d = antes.get(rol) - c.getBoundingClientRect().left;
          c.classList.add('barra4--quieta');
          c.style.transform = `translateX(${d}px)`;
        }
        requestAnimationFrame(() =>
          requestAnimationFrame(() => {
            for (const c of columnas.values()) {
              c.classList.remove('barra4--quieta');
              c.style.transform = '';
            }
          }),
        );
      },
      relaciones() {
        caja.querySelectorAll('.barra4__rel').forEach((n) => n.classList.remove('oculto'));
      },
    };
  }

  // ---------- Registro, respuestas supuestas y guardado del alumno ----------
  const registroDe = (fase) => estado.registro.filter((r) => r.fase === fase);
  // Si se salta a los resultados sin haber respondido, se usa el patrón esperado (y se avisa en pantalla).
  const ESPERADO = { opuesta: 1, control: 1, menos: 2, suena: 4, igual: 4, mas: 5 };
  function supuestos(fase) {
    if (fase === 'prueba') return barajar(ROLES).map((rol) => ({ fase, paso: 9, figura: NOM[rol], rol, relacion: RELACION[rol].frase, nivel: ESPERADO[rol], latencia: 0 }));
    if (fase === 'evitar') return [{ fase, paso: 10, figura: NOM.mas, rol: 'mas', relacion: RELACION.mas.frase, eleccion: NOM.mas, latencia: 0 }];
    return [];
  }
  const nivelesPrueba = () => registroDe('prueba').map((r) => ({ rol: r.rol, nivel: r.nivel }));
  const hayEjemplo = () => registroDe('prueba').some((r) => r.supuesto);
  const avisoEjemplo = () => (hayEjemplo() ? el('p', { class: 'aviso4', text: t('Respuestas de ejemplo: la ronda de incomodidad se saltó.', 'Respuestas de ejemplo: te saltaste la ronda de incomodidad.') }) : null);

  const CLAVE_GUARDADO = 'itaca-lab04-alumno-v1';
  const CAMPOS = ['fase', 'paso', 'figura', 'rol', 'relacion', 'nivel', 'eleccion', 'correcta', 'latencia'];
  function guardar(paso) {
    if (!ALUMNO) return;
    const registro = estado.registro.filter((r) => !r.supuesto).map((r) => Object.fromEntries(CAMPOS.filter((c) => r[c] !== undefined).map((c) => [c, r[c]])));
    try {
      localStorage.setItem(CLAVE_GUARDADO, JSON.stringify({ paso, registro, sonidoProbado: estado.sonidoProbado }));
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
      if (!g || !Number.isInteger(g.paso) || g.paso < 1 || g.paso >= PASOS.length || !Array.isArray(g.registro) || g.registro.length > 60) return null;
      const texto = (x) => x === undefined || (typeof x === 'string' && x.length < 80);
      const valido = g.registro.every((r) => r && typeof r.fase === 'string' && texto(r.fase) && ROLES.includes(r.rol) && texto(r.figura) && texto(r.relacion) && texto(r.eleccion) && (r.nivel === undefined || [1, 2, 3, 4, 5].includes(r.nivel)) && (r.correcta === undefined || typeof r.correcta === 'boolean') && Number.isFinite(r.latencia));
      return valido ? g : null;
    } catch (e) {
      return null;
    }
  }

  // ---------- Versión del alumno: bienvenida, pausa y resumen ----------
  async function bienvenida() {
    const guardado = leerGuardado();
    const chipsB = ['Necesitas sonido (mejor con auriculares, a volumen bajo)', 'Sin ayuda y sin tomar notas', 'Tus respuestas se guardan solo en tu navegador'].map((txt) => el('span', { class: 'il-chip il-chip--open', text: txt }));
    const pasos = [
      ['Relacionas', 'Aprendes el orden de seis figuras inventadas respecto de una de ellas.'],
      ['Escuchas', 'Una sola figura aparece varias veces seguida de un sonido molesto.'],
      ['Pruebas', 'Todas aparecen otra vez y dices cuánto te incomoda cada una.'],
    ].map(([titulo, texto]) => el('li', {}, el('strong', { text: titulo }), texto));
    const acciones = [];
    if (guardado) {
      const seguir = el('button', { type: 'button', class: 'il-btn il-btn--primary' }, `Seguir en el paso ${guardado.paso + 1} de ${PASOS.length}`, ico('arrow'));
      seguir.addEventListener('click', () => {
        prepararAudio();
        estado.registro = guardado.registro.map((r) => ({ ...r }));
        estado.sonidoProbado = !!guardado.sonidoProbado;
        irA(guardado.paso);
      });
      acciones.push(seguir);
    }
    diapo({
      etiqueta: 'Laboratorio 04 de 09',
      titulo: 'Transformación de funciones',
      cuerpo: ['Ya lo viste en clase. Ahora lo haces tú, a tu ritmo y con **otras figuras y otros nombres**.'],
      extra: el('div', { class: 'bienvenida' }, tiraFiguras('tira4--chica'), el('div', { class: 'bienvenida__chips' }, chipsB), el('ol', { class: 'bienvenida__pasos' }, pasos), acciones.length ? el('div', { class: 'bienvenida__acciones' }, acciones) : null),
    });
    await esperarAvance(guardado ? '→ o espacio para empezar de nuevo' : '→ o espacio para empezar', guardado ? 'Empezar de nuevo' : 'Empezar');
    borrarGuardado();
    estado.sonidoProbado = false;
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
    const prueba = registroDe('prueba').filter((r) => !r.supuesto);
    const porRol = new Map(prueba.map((r) => [r.rol, r]));
    const filas = ORDEN_RESULTADOS.filter((rol) => porRol.has(rol)).map((rol) => {
      const r = porRol.get(rol);
      return el('li', { class: 'resumen-fila' }, el('span', { class: 'frase-texto' }, nombre(rol), ` ${rol === 'suena' ? 'sonó cuatro veces' : RELACION[rol].frase}`), el('span', { class: 'resumen-fila__resp', text: `${r.nivel} · ${ESCALA[r.nivel - 1][1]}` }));
    });
    const evito = registroDe('evitar').find((r) => !r.supuesto);
    const otraVez = el('button', { type: 'button', class: 'il-btn il-btn--secondary', text: 'Repetir el experimento' });
    otraVez.addEventListener('click', () => reiniciar());
    const seguir = el('a', { class: 'il-btn il-btn--primary', href: URL_SIGUIENTE }, 'Seguir con el laboratorio', ico('arrow'));
    diapo({
      etiqueta: 'Fin',
      titulo: 'Así respondiste',
      cuerpo: [`Solo ${S} sonó. Esto es lo que te incomodó cada figura, de 1 (nada) a 5 (muchísimo):`],
      extra: [
        el('ul', { class: 'resumen-lista' }, filas.length ? filas : el('li', { class: 'resumen-fila', text: 'Te saltaste la ronda de incomodidad.' })),
        evito ? rt(`Si pudieras sacar una figura, sacarías **${evito.eleccion}**.`, 'p', 'diapo-texto resumen-titulo') : null,
        audio.activo ? null : el('p', { class: 'resumen-nota', text: 'Lo hiciste sin sonido, solo con el destello: así el efecto suele ser más débil.' }),
        el('p', { class: 'resumen-nota', text: 'No hay respuestas buenas o malas: lo que importa es qué pasó con las figuras que nunca sonaron. En la página «Qué acaba de pasar» lo vemos con calma.' }),
        el('p', { class: 'fin-acciones' }, seguir, otraVez),
      ],
      clase: 'diapo--red',
    });
  }

  // ---------- Piezas que se repiten ----------
  function tiraFiguras(clase = '', orden = ROLES) {
    return el('div', { class: `tira4 ${clase}`.trim() }, orden.map((rol) => figura(rol)));
  }

  // Controles de sonido del paso 3: probar, volumen y (para el alumno) apagar.
  function panelSonido(alProbar) {
    const ondas = el('span', { class: 'sonido4__ondas', 'aria-hidden': 'true' }, [1, 2, 3, 4, 5].map(() => el('i')));
    const probar = el('button', { type: 'button', class: 'il-btn il-btn--primary sonido4__probar', 'aria-keyshortcuts': 'S' }, ico('play'), t('Probar el sonido', 'Escuchar el sonido'), el('kbd', { text: 'S' }));
    const rango = el('input', { type: 'range', min: '5', max: '100', step: '5', value: String(audio.volumen), class: 'sonido4__rango', 'aria-label': 'Volumen del sonido' });
    const valor = el('span', { class: 'sonido4__valor', text: `${audio.volumen} %` });
    rango.addEventListener('input', () => {
      audio.volumen = Number(rango.value);
      valor.textContent = `${audio.volumen} %`;
      guardarSonido();
    });
    rango.addEventListener('pointerup', () => rango.blur());
    const apagar = el('button', { type: 'button', class: 'il-btn il-btn--secondary sonido4__apagar', 'aria-keyshortcuts': 'M' });
    apagar.addEventListener('click', (e) => {
      soltarFoco(e);
      alternarSonido();
      if (!audio.activo) alProbar();
    });
    const estadoTxt = el('p', { class: 'sonido4__estado', 'aria-live': 'polite' });
    const actualizar = () => {
      apagar.replaceChildren(ico(audio.activo ? 'mudo' : 'sonido'), audio.activo ? t('Silenciar (M)', 'Prefiero sin sonido') : t('Activar el sonido (M)', 'Activar el sonido'));
      rango.disabled = !audio.activo;
      estadoTxt.textContent = audio.activo ? '' : t('Sin sonido: solo se verá el destello.', 'Sin sonido: solo verás el destello.');
    };
    avisosSonido.add(actualizar);
    actualizar();
    const tocar = () => {
      sonar();
      ondas.classList.remove('sonido4__ondas--on');
      void ondas.offsetWidth;
      if (audio.activo) ondas.classList.add('sonido4__ondas--on');
      alProbar();
    };
    probar.addEventListener('click', (e) => {
      soltarFoco(e);
      tocar();
    });
    const panel = el(
      'div',
      { class: 'sonido4' },
      el('div', { class: 'sonido4__fila' }, el('span', { class: 'sonido4__parlante' }, ico('sonido'), ondas), probar),
      el('label', { class: 'sonido4__volumen' }, el('span', { text: 'Volumen' }), rango, valor),
      apagar,
      estadoTxt,
    );
    return { panel, tocar, soltar: () => avisosSonido.delete(actualizar) };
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
      notas: 'Recuerda el adelanto del lab 01 (PIM hacía perder puntos y la clase evitaba la espiral) y el del lab 03 (GLIP daba puntos y su opuesto los quitaba). Hoy no son puntos: es algo que se siente.',
      async ejecutar() {
        if (ALUMNO) return bienvenida();
        diapo({
          etiqueta: 'Laboratorio 04',
          titulo: 'Transformación de funciones',
          cuerpo: ['Seis figuras. Solo una va a sonar.'],
          extra: tiraFiguras('tira4--portada'),
          clase: 'diapo--portada',
        });
        await esperarAvance('→ empezar', 'Empezar');
      },
    },
    {
      parte: 'Inicio',
      nombre: '¿Algo te dio miedo sin que nada malo pasara?',
      notas: 'Recoge dos o tres ejemplos en voz alta (volar, un examen, un tipo de perro, una enfermedad). Para cada uno pregunta: "¿te pasó algo malo con eso, o te lo contaron, lo leíste, lo imaginaste?". No expliques nada.',
      async ejecutar() {
        diapo({
          etiqueta: t('Pregunta a la clase', 'Antes de seguir, piénsalo'),
          titulo: '¿Alguna vez algo te dio miedo sin que nada malo te pasara con eso?',
          clase: 'diapo--pregunta',
        });
        await esperarAvance();
      },
    },
    {
      parte: 'Inicio',
      nombre: 'El sonido: aviso y prueba de volumen',
      notas: 'Lee el aviso: es corto, desagradable pero inofensivo, y quien quiera puede taparse los oídos (igual verá el destello). Prueba el sonido una vez (S) y ajusta el volumen. Después de este paso no se vuelve a mencionar el sonido.',
      async ejecutar() {
        let liberar = null;
        const ctrl = panelSonido(() => {
          estado.sonidoProbado = true;
          liberar?.();
        });
        diapo({
          etiqueta: 'Antes de empezar',
          titulo: 'Hay un sonido',
          cuerpo: [t('Es corto, molesto e inofensivo. Escúchenlo una vez. Quien quiera, puede taparse los oídos cuando aparezca.', 'Es corto, molesto e inofensivo. Escúchalo una vez y ajusta el volumen. Si quieres, puedes taparte los oídos cuando aparezca: igual verás un destello.')],
          extra: ctrl.panel,
          clase: 'diapo--sonido',
        });
        manejadorTecla = (e) => {
          if (e.key.toLowerCase() === 's') {
            e.preventDefault();
            ctrl.tocar();
            return true;
          }
          return false;
        };
        try {
          // El docente puede seguir sin probar; el alumno debe escucharlo (o apagarlo) antes de seguir.
          if (ALUMNO && !estado.sonidoProbado) {
            pista.textContent = 'Escucha el sonido una vez (o apágalo) para seguir';
            await cancelable((listo) => (liberar = listo));
          }
          await esperarAvance();
        } finally {
          ctrl.soltar();
          manejadorTecla = null;
        }
      },
    },
    {
      parte: 'Relacionar',
      nombre: 'Seis figuras',
      notas: 'Haz notar que no se parecen entre sí. Esto importa para la página 2: nadie podrá decir que una molestó por "parecerse" a otra.',
      async ejecutar() {
        diapo({
          etiqueta: 'Parte 1 · Relacionar',
          titulo: 'Seis figuras',
          cuerpo: ['Son todas del mismo tamaño. Ninguna significa nada.'],
          extra: tiraFiguras('tira4--grande', barajar(ROLES)),
          clase: 'diapo--red',
        });
        await esperarAvance();
      },
    },
    {
      parte: 'Relacionar',
      nombre: 'Mostrar el orden',
      notas: 'Lee las frases sin explicar "más que qué". Si alguien pregunta, responde: "ya lo verán". La dimensión (incomodidad) la pondrá el sonido, igual que en el estudio original.',
      async ejecutar() {
        const d = diagramaOrden();
        const frases = FRASES_ORDEN.map((f) => el('li', { class: 'oculto' }, fraseOrden(f.partes, 'frase4--lista')));
        diapo({
          etiqueta: 'Parte 1 · Relacionar',
          titulo: 'El orden',
          cuerpo: [t('Lean cómo se relacionan las figuras y **aprendan el orden**: después habrá un repaso. Todavía no decimos «más» de qué: eso lo van a descubrir.', 'Lee cómo se relacionan las figuras y **aprende el orden**: después habrá un repaso. Todavía no te decimos «más» de qué: eso lo vas a descubrir.')],
          extra: el('div', { class: 'orden4' }, el('ul', { class: 'orden4__frases' }, frases), el('div', { class: 'orden4__diag' }, d.svg)),
          clase: 'diapo--red diapo--orden4',
        });
        for (let i = 0; i < FRASES_ORDEN.length; i++) {
          await esperarAvance('→ mostrar la siguiente frase');
          frases[i].classList.remove('oculto');
          d.mostrar(FRASES_ORDEN[i].rol);
        }
        await esperarAvance();
      },
    },
    {
      parte: 'Relacionar',
      nombre: 'Repaso rápido (verdadero o falso)',
      fase: 'repaso',
      notas: 'Es solo para asegurar que las relaciones están. Verdadero = 1, Falso = 2. Si la clase falla alguna, se vuelve a mostrar el diagrama y se repite. No se evalúa ninguna relación derivada aquí.',
      async ejecutar() {
        const ENSAYOS = [
          { partes: ['#mas', 'es menos que', '#suena'], verdadero: false },
          { partes: ['#igual', 'es igual a', '#suena'], verdadero: true },
          { partes: ['#menos', 'es más que', '#suena'], verdadero: false },
          { partes: ['#opuesta', 'es lo opuesto de', '#suena'], verdadero: true },
        ];
        for (let vuelta = 1; ; vuelta++) {
          let errores = 0;
          const lista = barajar(ENSAYOS);
          for (let k = 0; k < lista.length; k++) {
            const e = lista[k];
            const botones = [botonOpcion(el('span', { text: 'Verdadero' }), 0), botonOpcion(el('span', { text: 'Falso' }), 1)];
            const feedback = el('div', { class: 'ensayo-feedback', 'aria-live': 'polite' });
            mostrar(
              el(
                'div',
                { class: 'ensayo' },
                el('div', { class: 'ensayo-cabecera' }, el('p', { class: 'diapo-etiqueta', text: vuelta > 1 ? 'Repaso rápido · otra vez' : 'Repaso rápido' }), el('div', { class: 'ensayo-cabecera__fila' }, puntos(lista.length, k))),
                el('div', { class: 'ensayo-muestra ensayo-muestra--frase' }, frase4(e.partes, 'frase4--grande')),
                el('div', { class: 'opciones opciones--texto' }, botones),
                feedback,
              ),
            );
            pista.textContent = t('La clase dice: 1 verdadero · 2 falso', 'Elige: 1 verdadero · 2 falso');
            const r = await esperarEleccion(botones);
            const dijoV = r.i === 0;
            const ok = dijoV === e.verdadero;
            if (!ok) errores++;
            botones[r.i].classList.add(ok ? 'opcion--bien' : 'opcion--mal');
            marcar(botones[r.i], ok);
            mensaje(feedback, ok, ok ? '¡Correcto!' : `No. Era ${e.verdadero ? 'verdadero' : 'falso'}.`);
            estado.registro.push({ fase: 'repaso', paso: 6, figura: e.partes.map((p) => (p.startsWith('#') ? NOM[p.slice(1)] : p)).join(' '), rol: e.partes[0].slice(1), eleccion: dijoV ? 'verdadero' : 'falso', correcta: ok, latencia: Math.round(r.latencia) });
            await esperar(1300);
          }
          if (!errores) break;
          const d = diagramaOrden({ todo: true });
          diapo({
            etiqueta: 'Repaso rápido',
            titulo: 'Repasemos el orden',
            cuerpo: [t(`Hubo ${errores === 1 ? 'un error' : `${errores} errores`}. Miren el orden otra vez y repetimos.`, `Tuviste ${errores === 1 ? 'un error' : `${errores} errores`}. Mira el orden otra vez y repetimos.`)],
            extra: el('div', { class: 'orden4__diag orden4__diag--solo' }, d.svg),
            clase: 'diapo--red',
          });
          await esperarAvance('→ repetir el repaso', 'Repetir');
        }
        diapo({ etiqueta: 'Repaso rápido', titulo: t('Las cuatro, bien', 'Las cuatro, bien'), cuerpo: [t('Ya conocen el orden.', 'Ya conoces el orden.')], clase: 'diapo--cifra' });
        await esperarAvance();
      },
    },
    {
      parte: 'Escuchar',
      nombre: `${S} suena`,
      notas: `Antes de empezar, di solo: "Ahora miren". Durante la secuencia, no hables. Ocho presentaciones de 2 s: ${S} cuatro veces, cada una con el sonido y el destello; ${NOM.control} cuatro veces, sin nada. Avanza sola; ← la detiene. Es la única experiencia directa del experimento.`,
      async ejecutar() {
        diapo({ etiqueta: 'Parte 2 · Escuchar', titulo: t('Ahora miren', 'Ahora mira'), cuerpo: [t('Las figuras van a aparecer solas, una por vez.', 'Las figuras van a aparecer solas, una por vez. No tienes que hacer nada.')], clase: 'diapo--pregunta' });
        await esperarAvance('→ empezar la secuencia', 'Empezar');
        const orden = barajar(['suena', 'suena', 'suena', 'suena', 'control', 'control', 'control', 'control']);
        const hueco = el('div', { class: 'secuencia4__hueco' });
        const contador = el('p', { class: 'secuencia4__contador', 'aria-live': 'off' });
        mostrar(el('div', { class: 'secuencia4' }, hueco, contador));
        pista.textContent = '← detiene la secuencia';
        await esperar(900);
        for (let i = 0; i < orden.length; i++) {
          const rol = orden[i];
          contador.textContent = `${i + 1} de ${orden.length}`;
          hueco.replaceChildren(figura(rol, 'fig4--sola'));
          if (rol === 'suena') {
            await esperar(1000);
            sonar();
            await esperar(1000);
          } else {
            await esperar(2000);
          }
          hueco.replaceChildren();
          if (i < orden.length - 1) await esperar(Math.round(entre(1000, 2000)));
        }
        contador.textContent = `${orden.length} de ${orden.length}`;
        await esperar(600);
        await esperarAvance();
      },
    },
    {
      parte: 'Escuchar',
      nombre: '¿Qué pasará con las demás?',
      notas: 'Deja que la clase opine. Algunos dirán "nada, no sonaron". Otros, "FOLT va a molestar". No comentes.'.replace('FOLT', NOM.mas),
      async ejecutar() {
        const d = diagramaOrden({ todo: true });
        d.marcas();
        diapo({
          etiqueta: t('Pregunta a la clase', 'Antes de seguir, piénsalo'),
          titulo: `Solo ${S} sonó. ¿Qué pasará con las demás?`,
          extra: el('div', { class: 'orden4__diag orden4__diag--solo' }, d.svg),
          clase: 'diapo--red diapo--pregunta4',
        });
        await esperarAvance();
      },
    },
    {
      parte: 'Probar',
      nombre: 'Ronda de incomodidad (1 a 5)',
      fase: 'prueba',
      notas: 'Cada figura aparece sola 2 s; después, la escala. La clase dice un número y marcas el de la mayoría (o el promedio aproximado). No suena nada y no se anuncia. Si preguntan "¿va a sonar?": "respondan lo que sienten ahora".',
      async ejecutar() {
        // Instrucción explícita (16 dic 2026: nada misterioso).
        diapo({
          etiqueta: 'Parte 3 · Probar',
          titulo: t('Cuánto les incomoda cada figura', 'Cuánto te incomoda cada figura'),
          cuerpo: [
            t('Van a ver las seis figuras, una por vez, durante 2 segundos cada una.', 'Vas a ver las seis figuras, una por vez, durante 2 segundos cada una.'),
            t('Después de cada una, digan **cuánto les incomoda que aparezca**, de 1 (nada) a 5 (muchísimo).', 'Después de cada una, marca **cuánto te incomoda que aparezca**, de 1 (nada) a 5 (muchísimo).'),
            t('No hay respuestas correctas: respondan lo que sienten ahora.', 'No hay respuestas correctas: responde lo que sientes ahora.'),
          ],
          clase: 'diapo--pregunta',
        });
        await esperarAvance('→ empezar');
        let orden = barajar(ROLES);
        while (orden[0] === 'suena') orden = barajar(ROLES);
        for (let k = 0; k < orden.length; k++) {
          const rol = orden[k];
          const zonaPregunta = el('div', { class: 'escala4__zona' });
          mostrar(
            el(
              'div',
              { class: 'ensayo ensayo--escala4' },
              el('div', { class: 'ensayo-cabecera' }, el('p', { class: 'diapo-etiqueta', text: 'Parte 3 · Probar' }), el('div', { class: 'ensayo-cabecera__fila' }, puntos(orden.length, k))),
              el('div', { class: 'ensayo-muestra' }, figura(rol, 'fig4--sola')),
              zonaPregunta,
            ),
          );
          pista.textContent = '';
          await esperar(2000);
          const botones = ESCALA.map(([n, txt], i) => botonOpcion([el('span', { class: 'escala4__n', text: String(n) }), el('span', { class: 'escala4__txt', text: txt })], i, `opcion opcion--texto escala4__op escala4__op--${n}`));
          botones.forEach((b) => b.querySelector('.opcion-tecla').remove());
          zonaPregunta.append(el('p', { class: 'ensayo-texto-pregunta', text: t('¿Cuánto les incomoda que aparezca esta figura?', '¿Cuánto te incomoda que aparezca esta figura?') }), el('div', { class: 'opciones opciones--texto escala4' }, botones));
          pista.textContent = t('La clase dice un número: 1 a 5', 'Elige un número: 1 a 5');
          const r = await esperarEleccion(botones);
          botones[r.i].classList.add('opcion--elegida');
          estado.registro.push({ fase: 'prueba', paso: 9, figura: NOM[rol], rol, relacion: RELACION[rol].frase, nivel: r.i + 1, latencia: Math.round(r.latencia) });
          await esperar(550);
          mostrar();
          await esperar(300);
        }
      },
    },
    {
      parte: 'Probar',
      nombre: '¿Cuál evitarían?',
      fase: 'evitar',
      notas: `Mide la función de evitación, no solo la incomodidad. Si la mayoría elige ${NOM.mas}, es el resultado más llamativo: evitan antes la que nunca sonó que la que sí sonó.`,
      async ejecutar() {
        const opciones = barajar(['suena', 'mas', 'igual']);
        const botones = opciones.map((rol, i) => botonOpcion(figura(rol, 'fig4--opcion'), i, 'opcion opcion--fig4'));
        mostrar(
          el(
            'div',
            { class: 'ensayo' },
            el('div', { class: 'ensayo-cabecera' }, el('p', { class: 'diapo-etiqueta', text: t('Pregunta a la clase', 'Responde') })),
            el('p', { class: 'ensayo-texto-pregunta pregunta4', text: t('Si en la próxima ronda pudieran sacar una figura, ¿cuál sacarían?', 'Si en la próxima ronda pudieras sacar una figura, ¿cuál sacarías?') }),
            el('div', { class: 'opciones' }, botones),
          ),
        );
        pista.textContent = t('La clase elige: 1, 2 o 3', 'Elige: 1, 2 o 3');
        const r = await esperarEleccion(botones);
        const rol = opciones[r.i];
        botones[r.i].classList.add('opcion--elegida');
        estado.registro.push({ fase: 'evitar', paso: 10, figura: NOM[rol], rol, relacion: RELACION[rol].frase, eleccion: NOM[rol], latencia: Math.round(r.latencia) });
        await esperar(700);
        await esperarAvance();
      },
    },
    {
      parte: 'Resultados',
      nombre: 'Las barras, en orden',
      notas: `"Solo una barra tuvo sonido. Miren las demás". Primero, en el orden en que aparecieron; con un clic se ordenan según las relaciones. Patrón esperado: ${NOM.opuesta} ≤ ${NOM.control} < ${NOM.menos} < ${S} ≈ ${NOM.igual} ≤ ${NOM.mas}. No todos muestran el patrón completo.`,
      async ejecutar() {
        const g = graficoBarras(nivelesPrueba());
        const pieTxt = el('p', { class: 'red-pie', text: 'En el orden en que aparecieron.' });
        diapo({
          etiqueta: 'Resultados',
          titulo: t('Cuánto les incomodó cada figura', 'Cuánto te incomodó cada figura'),
          extra: [g.nodo, pieTxt, avisoEjemplo()],
          clase: 'diapo--red diapo--barras4',
        });
        await esperarAvance('→ ordenarlas según la relación', 'Ordenar');
        g.reordenar(ORDEN_RESULTADOS);
        await esperar(750);
        g.relaciones();
        pieTxt.textContent = `Ordenadas según su relación con ${S}.`;
        await esperarAvance('→ seguir');
        pieTxt.textContent = 'Solo una barra tuvo sonido. Miren las demás.';
        if (ALUMNO) pieTxt.textContent = 'Solo una barra tuvo sonido. Mira las demás.';
        await esperarAvance();
      },
    },
    {
      parte: 'Resultados',
      nombre: 'Lo que nunca sonó molestó más',
      notas: `Es el centro del laboratorio. Ningún principio de condicionamiento ni de generalización predice que algo que nunca se emparejó con el sonido moleste más que lo que sí se emparejó. Lo explica la relación "más que".`,
      async ejecutar() {
        const niveles = Object.fromEntries(nivelesPrueba().map((x) => [x.rol, x.nivel]));
        const b = niveles.suena ?? ESPERADO.suena;
        const f = niveles.mas ?? ESPERADO.mas;
        const g = graficoBarras([{ rol: 'suena', nivel: b }, { rol: 'mas', nivel: f }], 'barras4--dos');
        g.relaciones();
        const veredicto = el('p', { class: 'veredicto4 oculto' });
        if (f > b) veredicto.append(el('strong', { text: `${NOM.mas} molestó más` }));
        else if (f > 1) veredicto.append(`${NOM.mas} molestó, aunque nunca sonó`);
        else veredicto.append(`Esta vez ${NOM.mas} casi no molestó`);
        const sinSonido = !audio.activo ? el('p', { class: 'resumen-nota oculto', text: 'Sin sonido, el efecto suele ser más débil.' }) : null;
        const cifra = el('p', { class: 'cifra-grande cifra4 oculto' }, el('span', { text: `4 sonidos con ${S}` }), el('span', { class: 'cifra4__flecha', 'aria-hidden': 'true' }, ico('arrow')), el('span', { text: '5 figuras que cambiaron sin sonar nunca' }));
        diapo({
          etiqueta: 'Resultados',
          titulo: `${S} sonó cuatro veces. ${NOM.mas}, ninguna.`,
          extra: [g.nodo, veredicto, sinSonido, cifra, avisoEjemplo()],
          clase: 'diapo--red diapo--barras4',
        });
        await esperarAvance('→ el resultado');
        veredicto.classList.remove('oculto');
        sinSonido?.classList.remove('oculto');
        await esperarAvance('→ la cifra');
        cifra.classList.remove('oculto');
        await esperarAvance();
      },
    },
    {
      parte: 'Resultados',
      nombre: 'Se copia, cambia, se invierte',
      notas: 'Une con el lab 03: la tercera propiedad de un marco. En la equivalencia la función se copia; con otros marcos, se transforma según la relación.',
      async ejecutar() {
        const niveles = Object.fromEntries(nivelesPrueba().map((x) => [x.rol, x.nivel]));
        const datos = [
          ['igual', `${NOM.igual} es igual a ${S}`, `Molestó como ${S}`, ['Se ', el('strong', { text: 'copia' }), ' (transferencia)']],
          ['mas', `${NOM.mas} es más que ${S}`, 'Molestó más', ['Cambia de ', el('strong', { text: 'intensidad' })]],
          ['menos', `${NOM.menos} es menos que ${S}`, 'Molestó menos', ['Cambia de ', el('strong', { text: 'intensidad' })]],
          ['opuesta', `${NOM.opuesta} es lo opuesto de ${S}`, 'Molestó menos que el control, o calmó', ['Se ', el('strong', { text: 'invierte' })]],
          ['control', `${NOM.control}, sin relación`, 'Casi nada', ['Sin cambio (control)']],
        ];
        const cab = el('div', { class: 'tabla4__fila tabla4__fila--cabecera' }, ['Relación con ' + S, 'Qué pasó con la función', 'Nombre'].map((x) => el('span', { text: x })));
        const filas = datos.map(([rol, rel, que, nom]) =>
          el(
            'div',
            { class: 'tabla4__fila oculto' },
            el('span', { class: 'tabla4__rel' }, figura(rol, 'fig4--mini', false), el('span', { text: rel })),
            el('span', { class: 'tabla4__que' }, que, niveles[rol] ? el('span', { class: 'tabla4__nivel', title: t('Lo que marcó la clase', 'Lo que marcaste') }, `${niveles[rol]}/5`) : null),
            el('span', { class: 'tabla4__nom' }, nom),
          ),
        );
        const final = el('p', { class: 'tabla4__final oculto' }, 'Transformación de funciones');
        diapo({ etiqueta: 'Resultados', titulo: 'Se copia, cambia, se invierte', extra: el('div', { class: 'tabla4' }, cab, filas, final), clase: 'diapo--red diapo--tabla4' });
        await revelar([...filas, final], '→ mostrar la siguiente fila');
        await esperarAvance('→ en resumen');
        await cierreTres({
          titulo: 'Lo que acaba de pasar',
          hiciste: t('Ordenaron seis figuras con relaciones (igual, más que, menos que, opuesto). Solo una sonó. Después marcaron cuánto les incomodaba cada una, también las que nunca sonaron.', 'Ordenaste seis figuras con relaciones (igual, más que, menos que, opuesto). Solo una sonó. Después marcaste cuánto te incomodaba cada una, también las que nunca sonaron.'),
          significa: 'La molestia suele pasar a figuras que nunca sonaron, y pasa **según la relación**: se copia en la igual, crece en la «más que», baja en la «menos que» y se invierte en la opuesta. Eso es **transformación de funciones**.',
          responde: '¿Cómo puede algo darnos miedo sin que nos haya pasado nada malo con eso? Porque lo relacionamos con algo que sí nos hizo daño. Por eso un miedo puede crecer sin experiencias malas nuevas.',
        });
        await esperarAvance();
      },
    },
    {
      parte: 'Cierre',
      nombre: 'El estudio real',
      notas: 'Dos aclaraciones. Una: en el estudio la medida era fisiológica (activación), no una opinión. Dos: hoy la clase lo vivió con frases y un sonido, que es una versión mucho más simple. [verificar: detalles del procedimiento y de las medidas en Dougher et al., 2007]',
      async ejecutar() {
        const caja = (clase) => el('span', { class: `estudio4__caja estudio4__caja--${clase}` });
        const cols = [
          el(
            'div',
            { class: 'estudio4__col oculto' },
            el('p', { class: 'estudio4__n', text: '1 · Entrenamiento' }),
            el('div', { class: 'estudio4__vis estudio4__vis--tres' }, el('span', {}, caja('p'), el('small', { text: 'más pequeño' })), el('span', {}, caja('m'), el('small', { text: 'mediano' })), el('span', {}, caja('g'), el('small', { text: 'más grande' }))),
            el('p', { class: 'estudio4__txt', text: 'Claves de «más pequeño», «mediano» y «más grande» con figuras de distinto tamaño.' }),
          ),
          el(
            'div',
            { class: 'estudio4__col oculto' },
            el('p', { class: 'estudio4__n', text: '2 · Emparejamiento' }),
            el('div', { class: 'estudio4__vis' }, el('span', {}, caja('m'), el('small', { text: 'mediano' })), el('span', { class: 'estudio4__descarga', 'aria-hidden': 'true' }), el('span', { class: 'estudio4__rotulo', text: 'descarga leve' })),
            el('p', { class: 'estudio4__txt', text: 'Solo el estímulo mediano va seguido de una descarga eléctrica leve.' }),
          ),
          el(
            'div',
            { class: 'estudio4__col oculto' },
            el('p', { class: 'estudio4__n', text: '3 · Prueba' }),
            el('div', { class: 'estudio4__vis estudio4__vis--barras' }, ['menos', 'medio', 'mas'].map((k, i) => el('span', { class: `estudio4__barra estudio4__barra--${k}` }, el('i'), el('small', { text: ['«menos que»', 'emparejado', '«más que»'][i] })))),
            el('p', { class: 'estudio4__txt', text: 'Se mide la activación con la conductancia de la piel.' }),
          ),
        ];
        const resultado = rt('El estímulo «más que» provocó **más** activación que el emparejado; el «menos que», **menos**.', 'p', 'diapo-texto estudio4__resultado oculto');
        diapo({
          etiqueta: 'Cierre',
          titulo: 'El estudio real',
          cuerpo: [el('p', { class: 'estudio4__cita', text: 'Dougher, Hamilton, Fink y Harrington (2007)' })],
          extra: [el('div', { class: 'estudio4' }, cols), resultado],
          clase: 'diapo--red diapo--estudio4',
        });
        await revelar([...cols, resultado], '→ mostrar lo siguiente');
        await esperarAvance();
      },
    },
    {
      parte: 'Cierre',
      nombre: 'Los gatos son como panteras',
      notas: `Lo mismo que pasó con ${NOM.igual} y ${S}, pero con palabras que ya tienen historia. Una sola frase y un gato empieza a dar miedo.`,
      async ejecutar() {
        const lineas = [
          ['Las panteras son peligrosas.', 'aprendido'],
          ['Los gatos son como panteras.', 'una frase'],
          ['Los gatos son peligrosos.', 'derivado'],
        ].map(([txt, tag], i) => el('li', { class: `pantera4__linea pantera4__linea--${i + 1} oculto` }, el('span', { class: 'pantera4__tag', text: tag }), el('span', { text: txt })));
        const chipOrigen = el('span', { class: 'pantera4__funcion oculto', text: 'peligroso' });
        const chipViaja = el('span', { class: 'pantera4__funcion pantera4__funcion--viaja oculto', text: 'peligroso' });
        const enlace = el('span', { class: 'pantera4__enlace oculto' }, el('span', { text: 'es como' }));
        const red = el(
          'div',
          { class: 'pantera4__red', role: 'img', 'aria-label': 'Pantera, es como, gato: la función peligroso viaja de la pantera al gato' },
          el('span', { class: 'pantera4__nodo' }, el('span', { class: 'pantera4__palabra', text: 'pantera' }), chipOrigen),
          enlace,
          el('span', { class: 'pantera4__nodo pantera4__nodo--gato' }, el('span', { class: 'pantera4__palabra', text: 'gato' }), chipViaja),
        );
        diapo({
          etiqueta: 'Cierre',
          titulo: 'Una frase basta',
          extra: el('div', { class: 'pantera4' }, el('ol', { class: 'pantera4__lineas' }, lineas), red),
          clase: 'diapo--red diapo--pantera4',
        });
        await esperarAvance('→ siguiente frase');
        lineas[0].classList.remove('oculto');
        chipOrigen.classList.remove('oculto');
        await esperarAvance('→ siguiente frase');
        lineas[1].classList.remove('oculto');
        enlace.classList.remove('oculto');
        await esperarAvance('→ siguiente frase');
        lineas[2].classList.remove('oculto');
        chipViaja.classList.remove('oculto');
        await esperarAvance();
      },
    },
    {
      parte: 'Cierre',
      nombre: 'Adelanto: ¿por qué no viaja todo?',
      fase: 'adelanto',
      notas: 'Un gancho hacia el laboratorio 05 (clave funcional, Cfunc): por qué viajan unas funciones y no otras. La clase responde y marcas; después, "Mi jefe es un león. ¿Tu jefe tiene melena?". No se comenta.',
      async ejecutar() {
        const opciones = [...barajar([{ id: 'si', texto: 'Sí' }, { id: 'no', texto: 'No' }]), { id: 'ns', texto: 'No se puede saber' }];
        const botones = opciones.map((o, i) => botonOpcion(el('span', { text: o.texto }), i));
        mostrar(
          el(
            'div',
            { class: 'ensayo' },
            el('div', { class: 'ensayo-cabecera' }, el('p', { class: 'diapo-etiqueta', text: 'Adelanto · Laboratorio 05' })),
            el('div', { class: 'ensayo-marco' }, el('span', { class: 'frase4 frase4--fija', text: 'Los gatos son como panteras.' })),
            el('div', { class: 'ensayo-muestra ensayo-muestra--frase' }, el('p', { class: 'ensayo-texto-pregunta', text: '¿Los gatos son negros?' })),
            el('div', { class: 'opciones opciones--texto' }, botones),
          ),
        );
        pista.textContent = t('La clase elige: 1, 2 o 3', 'Elige: 1, 2 o 3');
        const r = await esperarEleccion(botones);
        botones[r.i].classList.add('opcion--elegida');
        estado.registro.push({ fase: 'adelanto', paso: 16, figura: 'gatos', rol: 'control', eleccion: opciones[r.i].texto, latencia: Math.round(r.latencia) });
        await esperar(600);
        const cierre = el('p', { class: 'diapo-texto oculto', text: 'Lo veremos en el laboratorio 05.' });
        diapo({
          etiqueta: 'Adelanto · Laboratorio 05',
          titulo: '¿Por qué no viaja todo?',
          cuerpo: [el('p', { class: 'cierre-linea', text: 'Mi jefe es un león.' }), el('p', { class: 'cierre-linea cierre-linea--pregunta', text: t('¿Tu jefe tiene melena?', '¿Tiene melena?') }), cierre],
          clase: 'diapo--pregunta',
        });
        await esperarAvance('→ seguir');
        cierre.classList.remove('oculto');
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
                prepararAudio();
                irA(i);
              });
              return el('li', {}, b);
            }),
          ),
        ),
      ),
      el('p', { class: 'esc-indice__ayuda', text: 'Teclas: → avanzar · ← paso anterior · 1 a 5 elegir · S probar el sonido · M silenciar · F pantalla completa · N notas · R reiniciar · Esc cerrar' }),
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
    // Al volver a un paso, se olvidan sus respuestas y las de los pasos siguientes.
    const fasesPosteriores = new Set(PASOS.slice(i).map((p) => p.fase).filter(Boolean));
    estado.registro = estado.registro.filter((r) => !fasesPosteriores.has(r.fase));
    // Al saltar hacia adelante sin responder, los resultados usan respuestas de ejemplo (y lo dicen).
    for (const p of PASOS.slice(0, i)) {
      if (!p.fase || estado.registro.some((r) => r.fase === p.fase)) continue;
      for (const e of supuestos(p.fase)) estado.registro.push({ ...e, supuesto: true });
    }
    setTimeout(() => correr(i), 0);
  }
  function reiniciar() {
    estado.registro = [];
    estado.sonidoProbado = false;
    borrarGuardado();
    irA(0);
  }
  dibujarBarraPasos();
  correr(0);
})();
