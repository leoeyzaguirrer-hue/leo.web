// Matrix de sesión · Leo Eyzaguirre. Leo escribe en español y el consultante lee en inglés.
// Todo lo escrito se guarda solo en este navegador (localStorage). La traducción pasa por /api/matrix-traducir.
(function () {
  'use strict';

  const $ = (s, raiz = document) => raiz.querySelector(s);
  const $$ = (s, raiz = document) => [...raiz.querySelectorAll(s)];
  // crear('button', { clase: 'x', alClick: fn, textContent: '…' }, ...hijos)
  const crear = (etiqueta, props = {}, ...hijos) => {
    const n = document.createElement(etiqueta);
    for (const [k, v] of Object.entries(props)) {
      if (k === 'clase') n.className = v;
      else if (/^al[A-Z]/.test(k)) n.addEventListener(k.slice(2).toLowerCase(), v);
      else if (k in n) n[k] = v;
      else n.setAttribute(k, v);
    }
    n.append(...hijos.filter((h) => h != null));
    return n;
  };

  // ---------- Textos ----------
  const CUADRANTES = {
    acciones: { en: 'What do I do when these obstacles show up?', es: '¿Qué hago cuando aparecen estos obstáculos?', ejemplo: 'Ej.: reviso el celular por horas' },
    hacia: { en: 'What can I do to move closer to what matters?', es: '¿Qué puedo hacer para acercarme a lo importante?', ejemplo: 'Ej.: llamar a mi hermana los domingos' },
    obstaculos: { en: 'What inner obstacles get in my way?', es: '¿Qué obstáculos internos encuentro?', ejemplo: 'Ej.: miedo a decepcionar' },
    importante: { en: 'Who or what matters to me?', es: '¿Quién o qué es importante para mí?', ejemplo: 'Ej.: mi familia' },
  };
  const PERIODOS = [
    ['ano', 'The last year', 'El último año'],
    ['seis', 'The last 6 months', 'Los últimos 6 meses'],
    ['mes', 'The last month', 'El último mes'],
    ['semana', 'The last week', 'La última semana'],
    ['hoy', 'Today', 'Hoy'],
    ['ahora', 'Here and now, with me', 'Aquí y ahora, conmigo'],
  ];
  const PASOS = [
    ['Let’s draw a map together', 'It’s called the Matrix. We’ll build it one line at a time.', 'Vamos a dibujar un mapa juntos. Se llama la Matrix y la armamos línea por línea.'],
    ['Everything alive moves along this line', 'Away from some things, toward others.', 'Todo ser vivo se mueve en esta línea: se aleja de unas cosas y se acerca a otras.'],
    ['When something hurts or scares us, we move away', 'With loud noise and fireworks, my dog hides in the deepest corner.', 'Cuando algo nos hace daño, nos alejamos. Con los cohetes, mi perrito se esconde en lo más profundo.'],
    ['When something feels good, we move toward it', 'Food, cuddles, a familiar voice: here comes my dog.', 'Cuando algo nos gusta, nos acercamos. Con caricias y comida, mi perrito viene.'],
    ['We do the same', 'We move away from what is painful and toward what is valuable.', 'Nosotros hacemos lo mismo: nos alejamos de lo doloroso y nos acercamos a lo valioso.'],
    ['People have one more line: language', 'Above is what the five senses can catch. You can see me do it, and I can see you do it.', 'La línea del lenguaje. Arriba está lo que se capta con los cinco sentidos: tú me ves hacerlo y yo te veo a ti.'],
    ['Below is what only you can notice', 'Thoughts, feelings, memories. Nobody else can see them.', 'Abajo está lo que solo tú puedes observar: pensamientos, emociones, recuerdos.'],
    ['And in the middle of it all, there’s you', 'Today, I’d like you to watch yourself as if you were a third person.', 'En medio de todo esto estás tú. Hoy la idea es que te observes como si fueras una tercera persona.'],
  ];
  // [pasos en que aparece, x, y, texto, tono]
  const FICHAS = [
    ['2 3 4', 110, 344, 'Away', 'navy'], ['2 3 4', 1080, 344, 'Toward', 'navy'],
    ['4', 210, 232, 'Pain', 'naranja'], ['4', 350, 160, 'Fear', 'naranja'], ['4', 170, 112, 'Shame', 'naranja'], ['4', 430, 244, 'Loss', 'naranja'],
    ['4', 800, 160, 'People we love', 'celeste'], ['4', 1040, 112, 'Joy', 'celeste'], ['4', 1010, 232, 'What we care about', 'celeste'],
    ['5', 260, 244, 'See', 'celeste'], ['5', 430, 244, 'Hear', 'celeste'], ['5', 600, 244, 'Touch', 'celeste'], ['5', 770, 244, 'Smell', 'celeste'], ['5', 940, 244, 'Taste', 'celeste'],
    ['6', 220, 356, 'Thoughts', 'celeste'], ['6', 415, 356, 'Feelings', 'celeste'], ['6', 600, 356, 'Memories', 'celeste'], ['6', 785, 356, 'Urges', 'celeste'], ['6', 965, 356, 'Sensations', 'celeste'],
    ['7', 130, 344, 'Away', 'navy'], ['7', 1060, 344, 'Toward', 'navy'],
    ['7', 300, 130, 'What I do to get away', 'blanco'], ['7', 900, 130, 'What I do to get closer', 'blanco'],
    ['7', 300, 450, 'What gets in my way', 'blanco'], ['7', 900, 450, 'Who and what matters', 'blanco'],
  ];

  // ---------- Estado ----------
  const LLAVE = 'matrix-leo-v1';
  const vacio = () => ({
    vista: 'intro', paso: 0, verEs: true, nombre: '', pngEs: false, abiertos: [],
    cuad: { acciones: [], hacia: [], obstaculos: [], importante: [] },
    ayuda: { corto: null, largo: null },
    loop: { visible: false, es: '', en: '', opciones: [] },
    tiempo: {},
    brujulas: [0, 1, 2].map(() => ({ valor: null, acciones: [null, null] })),
  });
  let E = vacio();
  try { E = Object.assign(vacio(), JSON.parse(localStorage.getItem(LLAVE) || '{}')); } catch { /* guardado ilegible: se empieza de cero */ }
  const guardar = () => { try { localStorage.setItem(LLAVE, JSON.stringify(E)); } catch { /* sin espacio o modo privado */ } };

  // ---------- Aviso breve, con deshacer ----------
  let relojTostada;
  function avisar(texto, accion, alPulsar) {
    const t = $('#tostada');
    t.replaceChildren(crear('span', { textContent: texto }));
    if (accion) t.append(crear('button', { type: 'button', textContent: accion, alClick: () => { t.hidden = true; alPulsar(); } }));
    t.hidden = false;
    clearTimeout(relojTostada);
    relojTostada = setTimeout(() => { t.hidden = true; }, 6000);
  }

  // ---------- Traducción ----------
  const memoria = new Map(); // lo ya traducido (o en camino), para no pedirlo dos veces
  let avisadoLocal = false;

  async function pedirTraduccion(texto, campo) {
    let motivo = 'red';
    try {
      const r = await fetch('/api/matrix-traducir', {
        method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ texto, campo }), signal: AbortSignal.timeout(20000),
      });
      if (r.ok) return await r.json();
      motivo = r.status === 401 ? 'acceso' : 'servicio';
    } catch { /* sin conexión o sin respuesta: se prueba con el navegador */ }
    if (motivo === 'acceso') {
      avisar('Tu acceso venció. Lo escrito sigue guardado.', 'Volver a entrar', () => { location.href = '/matrix-leo/acceso'; });
      throw new Error(motivo);
    }
    // Respaldo: el traductor que traen Chrome y Edge dentro del propio equipo. Corrige menos los errores de tipeo.
    if (campo !== 'loop' && 'Translator' in self) {
      const t = await self.Translator.create({ sourceLanguage: 'es', targetLanguage: 'en' });
      const en = await t.translate(texto);
      if (!avisadoLocal) { avisadoLocal = true; avisar('El traductor principal no responde: uso el del navegador. Revisa el inglés.'); }
      return { es: texto, en };
    }
    throw new Error(motivo);
  }
  function traducir(texto, campo) {
    const llave = campo + '|' + texto.toLowerCase();
    if (!memoria.has(llave)) {
      const p = pedirTraduccion(texto, campo);
      memoria.set(llave, p);
      p.catch(() => memoria.delete(llave));
    }
    return memoria.get(llave);
  }
  async function traducirNota(nota, campo, pintar) {
    const tanda = (nota.tanda || 0) + 1;
    nota.tanda = tanda;
    nota.estado = 'trad';
    pintar();
    try {
      const r = await traducir(nota.es, campo);
      if (nota.tanda !== tanda) return;
      Object.assign(nota, { es: r.es, en: r.en, estado: 'ok' });
    } catch {
      if (nota.tanda !== tanda) return;
      nota.estado = 'error';
    }
    guardar();
    pintar(nota);
  }
  const nuevaNota = (es) => ({ es, en: '', estado: 'trad' });

  // ---------- Una nota: inglés grande, español debajo; las dos se corrigen con un clic ----------
  function editarEnSitio(boton, valor, etiqueta, alGuardar) {
    const campo = crear('input', { type: 'text', value: valor, maxLength: 400, clase: 'edicion', 'aria-label': etiqueta });
    let listo = false;
    const cerrar = (guardarlo) => {
      if (listo) return;
      listo = true;
      const nuevo = campo.value.trim();
      if (guardarlo && nuevo && nuevo !== valor) alGuardar(nuevo);
      else if (campo.isConnected) campo.replaceWith(boton);
    };
    campo.addEventListener('keydown', (e) => { if (e.key === 'Enter') cerrar(true); if (e.key === 'Escape') cerrar(false); });
    campo.addEventListener('blur', () => cerrar(true));
    boton.replaceWith(campo);
    campo.focus();
    campo.select();
  }
  function nodoNota(etiqueta, nota, campo, pintar, borrar) {
    const lista = nota.estado === 'ok';
    const en = crear('button', { type: 'button', clase: 'nota__en', lang: lista ? 'en' : 'es', title: 'Corregir el inglés', textContent: lista ? nota.en : nota.es });
    en.addEventListener('click', () => editarEnSitio(en, nota.en || '', 'Inglés', (v) => {
      Object.assign(nota, { en: v, estado: 'ok', tanda: (nota.tanda || 0) + 1 });
      guardar();
      pintar();
    }));
    const textos = crear('div', { clase: 'nota__textos' }, en);
    if (lista) {
      const es = crear('button', { type: 'button', clase: 'nota__es es', title: 'Corregir el español y traducir de nuevo', textContent: nota.es });
      es.addEventListener('click', () => editarEnSitio(es, nota.es, 'Español', (v) => { nota.es = v; guardar(); traducirNota(nota, campo, pintar); }));
      textos.append(es);
    }
    if (nota.estado === 'error') {
      textos.append(crear('span', { clase: 'nota__error' }, 'Sin traducir. ', crear('button', { type: 'button', clase: 'enlace', textContent: 'Reintentar', alClick: () => traducirNota(nota, campo, pintar) })));
    }
    const n = crear(etiqueta, { clase: 'nota' }, textos,
      crear('button', { type: 'button', clase: 'nota__x', 'aria-label': `Borrar: ${nota.es}`, title: 'Borrar', innerHTML: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M7 7l10 10M17 7 7 17"/></svg>', alClick: borrar }));
    n.dataset.estado = nota.estado;
    return n;
  }
  // Mientras Leo escribe se adelanta la traducción, para que al presionar Enter ya esté lista.
  function adelantar(input, salida, campo) {
    let reloj;
    input.addEventListener('input', () => {
      clearTimeout(reloj);
      const texto = input.value.replace(/\s+/g, ' ').trim();
      if (texto.length < 4) { salida.textContent = ''; return; }
      reloj = setTimeout(() => {
        traducir(texto, campo).then((r) => { if (input.value.replace(/\s+/g, ' ').trim() === texto) salida.textContent = r.en; }).catch(() => {});
      }, 550);
    });
  }

  // ---------- Navegación ----------
  const VISTAS = ['intro', 'matrix', 'tiempo', 'brujulas'];
  function ir(vista) {
    E.vista = VISTAS.includes(vista) ? vista : 'intro';
    for (const v of $$('[data-vista]')) v.hidden = v.dataset.vista !== E.vista;
    for (const b of $$('[data-ir]')) { if (b.dataset.ir === E.vista) b.setAttribute('aria-current', 'page'); else b.removeAttribute('aria-current'); }
    if (E.vista === 'tiempo') pintarLados();
    if (E.vista === 'matrix') ajustar();
    scrollTo(0, 0);
    guardar();
  }
  for (const b of $$('[data-ir]')) b.addEventListener('click', () => ir(b.dataset.ir));

  // ---------- 1 · Introducción ----------
  const svg = (etiqueta, atributos) => {
    const n = document.createElementNS('http://www.w3.org/2000/svg', etiqueta);
    for (const k in atributos) n.setAttribute(k, atributos[k]);
    return n;
  };
  for (const [pasos, x, y, texto, tono] of FICHAS) {
    const ancho = texto.length * 11.6 + 44;
    const g = svg('g', { class: `ficha ficha--${tono}`, 'data-en': pasos });
    const t = svg('text', { x, y: y + 7 });
    t.textContent = texto;
    g.append(svg('rect', { x: x - ancho / 2, y: y - 22, width: ancho, height: 44, rx: 22 }), t);
    $('#fichas').append(g);
  }
  for (const [id, x, y, r, color] of [['cohete-1', 720, 120, 74, '#f07d22'], ['cohete-2', 900, 190, 52, '#fcbf14'], ['cohete-3', 560, 76, 44, '#178dd0']]) {
    for (let i = 0; i < 12; i++) {
      const a = (i * Math.PI) / 6;
      const p = (k) => `${(x + Math.cos(a) * r * k).toFixed(1)} ${(y + Math.sin(a) * r * k).toFixed(1)}`;
      $('#' + id).append(svg('path', { d: `M${p(0.35)}L${p(1)}`, stroke: color, 'stroke-width': 9, 'stroke-linecap': 'round' }));
    }
  }
  PASOS.forEach((p, i) => $('#puntos').append(crear('button', { type: 'button', 'aria-label': `Paso ${i + 1}`, alClick: () => paso(i) })));

  function paso(n) {
    E.paso = Math.max(0, Math.min(PASOS.length - 1, n));
    const escena = $('#escena');
    escena.dataset.paso = E.paso;
    for (const g of $$('[data-en]', escena)) g.classList.toggle('on', g.dataset.en.split(' ').includes(String(E.paso)));
    const [en, sub, es] = PASOS[E.paso];
    $('#intro-en').textContent = en;
    $('#intro-sub').textContent = sub;
    $('#intro-es').textContent = es;
    $('#atras').disabled = E.paso === 0;
    $('#adelante').setAttribute('aria-label', E.paso === PASOS.length - 1 ? 'Ir a la Matrix' : 'Paso siguiente');
    $$('#puntos button').forEach((b, i) => { if (i === E.paso) b.setAttribute('aria-current', 'step'); else b.removeAttribute('aria-current'); });
    guardar();
  }
  const siguiente = () => (E.paso === PASOS.length - 1 ? ir('matrix') : paso(E.paso + 1));
  $('#adelante').addEventListener('click', siguiente);
  $('#atras').addEventListener('click', () => paso(E.paso - 1));
  document.addEventListener('keydown', (e) => {
    if (E.vista !== 'intro' || $('dialog[open]') || e.target.matches('input')) return;
    if (e.key === 'ArrowRight') siguiente();
    if (e.key === 'ArrowLeft') paso(E.paso - 1);
  });

  // ---------- 2 · Cuadrantes: se abren en cualquier orden ----------
  function pintarCuad(id) {
    const c = CUADRANTES[id];
    const caja = $(`[data-cuad="${id}"]`);
    const abierto = E.abiertos.includes(id) || E.cuad[id].length > 0;
    caja.classList.toggle('cuad--cerrado', !abierto);
    if (!abierto) {
      caja.replaceChildren(crear('button', { type: 'button', clase: 'cuad__abrir', alClick: () => { E.abiertos.push(id); guardar(); pintarCuad(id); $('input', caja).focus(); } },
        crear('span', { clase: 'cuad__titulo', lang: 'en', textContent: c.en }),
        crear('span', { clase: 'cuad__sub es', textContent: c.es }),
        crear('span', { clase: 'cuad__mas', 'aria-hidden': 'true', textContent: '+' })));
      return;
    }
    const input = crear('input', { type: 'text', maxLength: 400, autocomplete: 'off', spellcheck: false, placeholder: c.ejemplo, 'aria-label': `Escribe en español: ${c.es}` });
    const previa = crear('p', { clase: 'previa', lang: 'en', 'aria-hidden': 'true' });
    adelantar(input, previa, id);
    const form = crear('form', { clase: 'cuad__form' }, input, crear('button', { type: 'submit', clase: 'cuad__ok', 'aria-label': 'Agregar', textContent: '+' }));
    form.addEventListener('submit', (e) => {
      e.preventDefault();
      const texto = input.value.replace(/\s+/g, ' ').trim();
      if (!texto) return;
      const nota = nuevaNota(texto);
      E.cuad[id].push(nota);
      input.value = '';
      previa.textContent = '';
      guardar();
      traducirNota(nota, id, (hecha) => pintarNotas(id, hecha));
      input.focus();
    });
    caja.replaceChildren(
      crear('h2', { clase: 'cuad__titulo', lang: 'en', textContent: c.en }),
      crear('p', { clase: 'cuad__sub es', textContent: c.es }),
      crear('ul', { clase: 'notas' }), form, previa);
    if (id === 'acciones') caja.append(crear('div', { clase: 'ayuda', id: 'ayuda', hidden: true }));
    pintarNotas(id);
  }
  function pintarNotas(id, recien) {
    const caja = $(`[data-cuad="${id}"]`);
    const lista = $('.notas', caja);
    if (!lista) return;
    const notas = E.cuad[id];
    lista.replaceChildren(...notas.map((nota) => {
      const n = nodoNota('li', nota, id, (h) => pintarNotas(id, h), () => {
        const i = notas.indexOf(nota);
        notas.splice(i, 1);
        guardar();
        pintarNotas(id);
        avisar('Nota borrada.', 'Deshacer', () => { notas.splice(i, 0, nota); guardar(); pintarNotas(id); });
      });
      if (recien === nota) n.classList.add('nota--llega');
      return n;
    }));
    if (id === 'acciones') pintarAyuda();
    ajustar();
  }
  // Achica las notas por pasos hasta que la Matrix entera quepa en la pantalla, sin bajar.
  function ajustar() {
    const t = $('.tablero');
    if (t.hidden) return;
    for (let n = 0; n <= 3; n++) {
      t.dataset.ajuste = n;
      if (document.documentElement.scrollHeight <= innerHeight + 1) return;
    }
  }
  addEventListener('resize', ajustar);

  // Preguntas de utilidad: a corto y a largo plazo.
  function pintarAyuda() {
    const caja = $('#ayuda');
    if (!caja) return;
    caja.hidden = E.cuad.acciones.length === 0;
    const fila = (plazo, en, es) => {
      const botones = [[true, 'Yes'], [false, 'No']].map(([v, t]) => {
        const b = crear('button', { type: 'button', lang: 'en', textContent: t, alClick: () => responder(plazo, v) });
        b.setAttribute('aria-pressed', String(E.ayuda[plazo] === v));
        return b;
      });
      const f = crear('div', { clase: 'ayuda__fila', 'aria-label': es }, crear('span', {}, crear('b', { lang: 'en', textContent: en }), crear('small', { clase: 'es', textContent: es })), ...botones);
      f.setAttribute('role', 'group');
      return f;
    };
    const { corto, largo } = E.ayuda;
    let cierre = null;
    if (corto !== null && largo !== null) {
      if (corto && !largo) cierre = ['It helps for a moment, and then it all comes back.', 'Ayuda un momento y luego todo vuelve.'];
      else if (!largo) cierre = ['It doesn’t help, and we still keep doing it.', 'No ayuda, y aun así seguimos haciéndolo.'];
      else cierre = ['Then it may belong on the other side.', 'Entonces quizá va en el otro lado.'];
    }
    caja.replaceChildren(
      fila('corto', 'Does it help in the short term?', '¿Te ayuda a corto plazo?'),
      fila('largo', 'Does it help in the long term?', '¿Te ayuda a largo plazo?'));
    if (cierre) caja.append(crear('p', { clase: 'ayuda__cierre', lang: 'en' }, cierre[0], crear('small', { clase: 'es', lang: 'es', textContent: cierre[1] })));
    if (!E.loop.visible) caja.append(crear('button', { type: 'button', clase: 'enlace', textContent: 'Dibujar el loop', alClick: () => mostrarLoop() }));
    ajustar();
  }
  function responder(plazo, valor) {
    E.ayuda[plazo] = E.ayuda[plazo] === valor ? null : valor;
    guardar();
    pintarAyuda();
    if (E.ayuda.largo === false && E.ayuda.corto !== null && !E.loop.visible) mostrarLoop();
  }

  // ---------- El loop ----------
  function panelLoop(abrir) {
    $('#loop-panel').hidden = !abrir;
    $('#loop-aro').setAttribute('aria-expanded', String(abrir));
    if (abrir) { $('#loop-input').value = E.loop.es; $('#loop-input').focus({ preventScroll: true }); }
  }
  function mostrarLoop() {
    E.loop.visible = true;
    guardar();
    pintarLoop();
    pintarAyuda();
    panelLoop(true);
  }
  function pintarLoop() {
    const { visible, en, es, opciones } = E.loop;
    $('#loop').hidden = !visible;
    $('.tablero').classList.toggle('con-loop', visible);
    ajustar();
    const nombre = $('#loop-nombre');
    nombre.textContent = en || 'Name it';
    nombre.classList.toggle('loop__nombre--vacio', !en);
    const larga = Math.max(0, ...en.split(/\s|(?<=-)/).map((p) => p.length));
    nombre.dataset.largo = larga > 11 ? 3 : larga > 8 ? 2 : 1;
    $('#loop-es').textContent = en ? es : '';
    $('#loop-aro').setAttribute('aria-label', en ? `Loop: ${en}. Cambiar el nombre` : 'Ponerle nombre al loop');
    const elegir = (v) => { E.loop.en = v; guardar(); pintarLoop(); };
    $('#loop-opciones').replaceChildren(...opciones.map((o) => {
      const b = crear('button', { type: 'button', lang: 'en', textContent: o, alClick: () => elegir(o) });
      b.setAttribute('aria-pressed', String(o === en));
      return b;
    }));
    if (en) $('#loop-opciones').append(crear('label', { clase: 'loop__mano' }, 'O escríbelo a mano en inglés', crear('input', { type: 'text', lang: 'en', value: en, maxLength: 40, alChange: (e) => elegir(e.target.value.trim()) })));
  }
  $('#loop-aro').addEventListener('click', () => panelLoop($('#loop-panel').hidden));
  $('#loop-cerrar').addEventListener('click', () => panelLoop(false));
  $('#loop-quitar').addEventListener('click', () => { E.loop = vacio().loop; panelLoop(false); guardar(); pintarLoop(); pintarAyuda(); });
  $('#loop-panel').addEventListener('keydown', (e) => { if (e.key === 'Escape') { panelLoop(false); $('#loop-aro').focus(); } });
  $('#loop-form').addEventListener('submit', async (e) => {
    e.preventDefault();
    const texto = $('#loop-input').value.trim();
    if (!texto) return;
    const boton = $('#loop-form button');
    boton.disabled = true;
    boton.textContent = 'Creando…';
    try {
      const r = await traducir(texto, 'loop');
      Object.assign(E.loop, { es: r.es, opciones: r.opciones, en: r.opciones[0] });
      $('#loop-input').value = r.es;
    } catch {
      Object.assign(E.loop, { es: texto, en: texto, opciones: [] });
      avisar('No pude crear el verbo. Escríbelo a mano en inglés.');
    }
    boton.disabled = false;
    boton.textContent = 'Crear verbo';
    guardar();
    pintarLoop();
  });

  // ---------- 3 · Lado A / lado B ----------
  function pintarLados() {
    $('#lado-a-en').textContent = E.loop.en ? `Moving away and ${E.loop.en.toLowerCase()}` : 'Moving away, stuck in the loop';
  }
  for (const [id, en, es] of PERIODOS) {
    const a = crear('span', { clase: 'pct pct--a' });
    const b = crear('span', { clase: 'pct pct--b' });
    const rango = crear('input', { type: 'range', min: 0, max: 100, step: 5, 'aria-label': `${es}: porcentaje en el lado A` });
    const fila = crear('div', { clase: 'periodo' }, crear('div', { clase: 'periodo__t' }, crear('b', { lang: 'en', textContent: en }), crear('small', { clase: 'es', textContent: es })), a, rango, b);
    const pintar = () => {
      const v = E.tiempo[id];
      const puesto = typeof v === 'number';
      fila.classList.toggle('periodo--vacio', !puesto);
      rango.value = puesto ? v : 50;
      rango.style.setProperty('--a', rango.value + '%');
      a.textContent = puesto ? `${v}%` : '–';
      b.textContent = puesto ? `${100 - v}%` : '–';
      rango.setAttribute('aria-valuetext', puesto ? `${v}% lado A, ${100 - v}% lado B` : 'Sin responder');
    };
    const poner = () => { E.tiempo[id] = Number(rango.value); guardar(); pintar(); };
    rango.addEventListener('input', poner);
    rango.addEventListener('pointerup', poner); // también cuenta si la respuesta es justo 50 y 50
    fila.repintar = pintar;
    $('#periodos').append(fila);
  }
  const pintarTiempo = () => { pintarLados(); for (const f of $$('.periodo')) f.repintar(); };

  // ---------- 4 · Brújulas ----------
  function campoBrujula(leer, poner, campo, ejemplo, etiqueta) {
    const caja = crear('div', { clase: 'bcampo' });
    const pintar = (recien) => {
      const nota = leer();
      if (nota) {
        const n = nodoNota('div', nota, campo, pintar, () => {
          poner(null);
          guardar();
          pintar();
          avisar('Nota borrada.', 'Deshacer', () => { poner(nota); guardar(); pintar(); });
        });
        if (recien === nota) n.classList.add('nota--llega');
        caja.replaceChildren(n);
        return;
      }
      const input = crear('input', { type: 'text', maxLength: 400, autocomplete: 'off', spellcheck: false, placeholder: ejemplo, 'aria-label': etiqueta });
      const meter = (seguir) => {
        const texto = input.value.replace(/\s+/g, ' ').trim();
        if (!texto || leer()) return;
        const nueva = nuevaNota(texto);
        poner(nueva);
        guardar();
        const campos = $$('#brujulas .bcampo');
        const i = campos.indexOf(caja);
        traducirNota(nueva, campo, pintar);
        if (seguir) campos.slice(i + 1).map((c) => $('input', c)).find(Boolean)?.focus();
      };
      input.addEventListener('keydown', (e) => { if (e.key === 'Enter') meter(true); });
      input.addEventListener('blur', () => meter(false));
      caja.replaceChildren(input);
    };
    pintar();
    return caja;
  }
  const DIBUJO = '<svg viewBox="0 0 120 120" aria-hidden="true"><circle cx="60" cy="60" r="52"/><path class="marcas" d="M60 14v8M60 98v8M14 60h8M98 60h8"/><g class="aguja"><path d="M60 24 72 60H48Z"/><path d="M60 96 48 60h24Z"/></g><circle class="pivote" cx="60" cy="60" r="5"/></svg>';
  function pintarBrujulas() {
    $('#brujulas').replaceChildren(...E.brujulas.map((b, i) => crear('section', { clase: 'brujula' },
      crear('div', { clase: 'brujula__dib', innerHTML: DIBUJO }),
      crear('h2', { lang: 'en' }, `Value ${i + 1}`, crear('small', { clase: 'es', lang: 'es', textContent: `Valor ${i + 1}` })),
      campoBrujula(() => b.valor, (n) => { b.valor = n; }, 'valor', ['Ej.: ser un padre presente', 'Ej.: honestidad', 'Ej.: cuidar mi salud'][i], `Valor ${i + 1}, en español`),
      crear('h3', { lang: 'en' }, 'Two actions that take me there', crear('small', { clase: 'es', lang: 'es', textContent: 'Dos acciones que me llevan ahí' })),
      ...[0, 1].map((j) => campoBrujula(() => b.acciones[j], (n) => { b.acciones[j] = n; }, 'accion', j ? 'Segunda acción' : 'Primera acción', `Acción ${j + 1} del valor ${i + 1}, en español`)))));
  }

  // ---------- Descarga ----------
  let lienzo = null;
  let turno = 0;
  const tipoPng = () => $('input[name="tipo"]:checked')?.value || 'matrix';
  async function previaPng() {
    const mio = ++turno;
    const c = await window.MatrixImagen.dibujar(tipoPng(), E, { es: E.pngEs, nombre: E.nombre, cuadrantes: CUADRANTES, periodos: PERIODOS });
    if (mio !== turno) return;
    lienzo = c;
    $('#previa-png').replaceChildren(c);
    const notas = [...Object.values(E.cuad).flat(), ...E.brujulas.flatMap((b) => [b.valor, ...b.acciones])].filter(Boolean);
    const faltan = notas.filter((n) => n.estado !== 'ok').length;
    $('#png-aviso').textContent = faltan ? `Ojo: ${faltan === 1 ? 'hay 1 nota' : `hay ${faltan} notas`} sin traducir.` : '';
  }
  $('#descargar').addEventListener('click', () => {
    $(`input[name="tipo"][value="${E.vista === 'intro' ? 'matrix' : E.vista}"]`).checked = true;
    $('#png-nombre').value = E.nombre;
    $('#png-es').checked = E.pngEs;
    $('#dlg-png').showModal();
    previaPng();
  });
  for (const r of $$('input[name="tipo"]')) r.addEventListener('change', previaPng);
  $('#png-es').addEventListener('change', (e) => { E.pngEs = e.target.checked; guardar(); previaPng(); });
  $('#png-nombre').addEventListener('input', (e) => { E.nombre = e.target.value.trim(); guardar(); previaPng(); });
  const aBlob = async () => {
    await previaPng();
    return new Promise((ok, mal) => lienzo.toBlob((b) => (b ? ok(b) : mal(new Error('png'))), 'image/png'));
  };
  $('#form-png').addEventListener('submit', async (e) => {
    e.preventDefault();
    const url = URL.createObjectURL(await aBlob());
    const hoy = new Date();
    const fecha = [hoy.getFullYear(), hoy.getMonth() + 1, hoy.getDate()].map((n) => String(n).padStart(2, '0')).join('-');
    const nombre = { matrix: 'matrix', tiempo: 'side-a-side-b', brujulas: 'compasses', todo: 'matrix-full' }[tipoPng()];
    const a = crear('a', { href: url, download: `${nombre}-${fecha}.png` });
    document.body.append(a);
    a.click();
    a.remove();
    setTimeout(() => URL.revokeObjectURL(url), 10000);
    $('#png-aviso').textContent = 'Listo: está en tus descargas.';
  });
  $('#png-copiar').addEventListener('click', async () => {
    try {
      await navigator.clipboard.write([new ClipboardItem({ 'image/png': aBlob() })]);
      $('#png-aviso').textContent = 'Imagen copiada: pégala en el chat o el correo.';
    } catch { $('#png-aviso').textContent = 'Este navegador no deja copiar la imagen. Descárgala.'; }
  });

  // ---------- Sesión nueva, español y cierre de diálogos ----------
  for (const b of $$('[data-cerrar]')) b.addEventListener('click', () => b.closest('dialog').close());
  $('#nueva').addEventListener('click', () => $('#dlg-nueva').showModal());
  $('#nueva-si').addEventListener('click', () => {
    const { verEs, pngEs } = E;
    E = Object.assign(vacio(), { verEs, pngEs });
    memoria.clear();
    guardar();
    $('#dlg-nueva').close();
    panelLoop(false);
    todo();
  });
  const idioma = () => { document.body.classList.toggle('sin-es', !E.verEs); $('#ver-es').checked = E.verEs; ajustar(); };
  $('#ver-es').addEventListener('change', (e) => { E.verEs = e.target.checked; guardar(); idioma(); });

  function todo() {
    const vista = E.vista;
    idioma();
    paso(E.paso);
    for (const id of Object.keys(CUADRANTES)) pintarCuad(id);
    pintarLoop();
    pintarTiempo();
    pintarBrujulas();
    ir(vista);
  }
  todo();
  // Lo que quedó a medio traducir al cerrar la página se retoma.
  for (const id of Object.keys(CUADRANTES)) for (const n of E.cuad[id]) if (n.estado === 'trad') traducirNota(n, id, () => pintarNotas(id));
  for (const b of E.brujulas) for (const [n, campo] of [[b.valor, 'valor'], [b.acciones[0], 'accion'], [b.acciones[1], 'accion']]) if (n?.estado === 'trad') traducirNota(n, campo, () => pintarBrujulas());
})();
