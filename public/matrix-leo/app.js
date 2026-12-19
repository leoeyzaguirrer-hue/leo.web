// Matrix de sesión · Leo Eyzaguirre. Leo escribe en español y el consultante lee en inglés (o todo en español, sin traductor).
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
  // Los mismos pasos cuando la sesión es solo en español.
  const PASOS_ES = [
    ['Vamos a dibujar un mapa', 'Se llama la Matrix y la armamos línea por línea.'],
    ['Todo ser vivo se mueve en esta línea', 'Se aleja de unas cosas y se acerca a otras.'],
    ['Cuando algo nos hace daño, nos alejamos', 'Con los cohetes, mi perrito se esconde en lo más profundo.'],
    ['Cuando algo nos gusta, nos acercamos', 'Con caricias y comida, mi perrito viene.'],
    ['Nosotros hacemos lo mismo', 'Nos alejamos de lo doloroso y nos acercamos a lo valioso.'],
    ['Las personas tenemos una línea más: el lenguaje', 'Arriba está lo que se capta con los cinco sentidos: tú me ves hacerlo y yo te veo a ti.'],
    ['Abajo está lo que solo tú puedes observar', 'Pensamientos, emociones, recuerdos. Nadie más los ve.'],
    ['Y en medio de todo esto estás tú', 'Hoy la idea es que te observes como si fueras una tercera persona.'],
  ];
  // Al tocar «ME»: mirar el mapa con distancia.
  const PREGUNTAS_YO = [
    ['Take a step back and look at the whole map. What do you notice?', 'Da un paso atrás y mira todo el mapa. ¿Qué notas?'],
    ['Who is noticing all of this?', '¿Quién está notando todo esto?'],
    ['Thoughts and feelings come and go. What part of you has been here the whole time, watching them?', 'Los pensamientos y las emociones van y vienen. ¿Qué parte de ti ha estado aquí todo el tiempo, mirándolos?'],
    ['If someone you love showed you this map, what would you tell them?', 'Si alguien a quien quieres te mostrara este mapa, ¿qué le dirías?'],
    ['From here, what is one small step you would like to take?', 'Desde aquí, ¿qué paso pequeño te gustaría dar?'],
  ];
  // [pasos en que aparece, x, y, texto, tono]; el español sale de FICHAS_ES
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

  const FICHAS_ES = {
    Away: 'Me alejo', Toward: 'Me acerco', Pain: 'Dolor', Fear: 'Miedo', Shame: 'Vergüenza', Loss: 'Pérdida', 'People we love': 'Personas que queremos', Joy: 'Alegría', 'What we care about': 'Lo que nos importa',
    See: 'Ver', Hear: 'Oír', Touch: 'Tocar', Smell: 'Oler', Taste: 'Saborear', Thoughts: 'Pensamientos', Feelings: 'Emociones', Memories: 'Recuerdos', Urges: 'Impulsos', Sensations: 'Sensaciones',
    'What I do to get away': 'Lo que hago para alejarme', 'What I do to get closer': 'Lo que hago para acercarme', 'What gets in my way': 'Lo que se interpone', 'Who and what matters': 'Quién y qué me importa',
  };

  // ---------- Estado ----------
  const LLAVE = 'matrix-leo-v1';
  const vacio = () => ({
    vista: 'intro', paso: 0, modo: 'en', verEs: true, nombre: '', pngEs: false, abiertos: [],
    cuad: { acciones: [], hacia: [], obstaculos: [], importante: [] },
    ayuda: { corto: null, largo: null },
    loop: { visible: false, es: '', en: '', opciones: [] },
    tiempo: {}, tiempoFecha: '', antes: null,
    brujulas: [0, 1, 2].map(() => ({ valor: null, marca: null, acciones: [null, null] })),
  });
  let E = vacio();
  // Lo guardado (en el navegador o en un archivo) se copia campo por campo: lo que no corresponde se descarta.
  function limpiar(d) {
    const s = vacio();
    const texto = (v, max = 400) => (typeof v === 'string' ? v.slice(0, max) : '');
    const siNo = (v) => (typeof v === 'boolean' ? v : null);
    const nota = (n) => {
      if (!n || !(texto(n.es).trim() || texto(n.en).trim())) return null;
      const limpia = { es: texto(n.es), en: texto(n.en), estado: ['ok', 'trad', 'error', 'local'].includes(n.estado) ? n.estado : 'local' };
      if (limpia.estado === 'ok' && !limpia.en) limpia.estado = 'local';
      for (const p of ['corto', 'largo']) if (siNo(n[p]) !== null) limpia[p] = n[p];
      return limpia;
    };
    const porcentajes = (t) => Object.fromEntries(PERIODOS.map(([id]) => [id, t?.[id]]).filter(([, v]) => typeof v === 'number' && v >= 0 && v <= 100));
    const fecha = (v) => (/^\d{4}-\d{2}-\d{2}$/.test(v) ? v : '');
    if (!d || typeof d !== 'object') return s;
    if (VISTAS.includes(d.vista)) s.vista = d.vista;
    if (Number.isInteger(d.paso)) s.paso = d.paso;
    s.modo = d.modo === 'es' ? 'es' : 'en';
    s.verEs = d.verEs !== false;
    s.pngEs = d.pngEs === true;
    s.nombre = texto(d.nombre, 40);
    s.abiertos = Object.keys(CUADRANTES).filter((id) => Array.isArray(d.abiertos) && d.abiertos.includes(id));
    for (const id of Object.keys(CUADRANTES)) if (Array.isArray(d.cuad?.[id])) s.cuad[id] = d.cuad[id].slice(0, 100).map(nota).filter(Boolean);
    s.ayuda = { corto: siNo(d.ayuda?.corto), largo: siNo(d.ayuda?.largo) };
    s.loop = { visible: d.loop?.visible === true, es: texto(d.loop?.es, 60), en: texto(d.loop?.en, 60), opciones: Array.isArray(d.loop?.opciones) ? d.loop.opciones.slice(0, 3).map((o) => texto(o, 60)).filter(Boolean) : [] };
    s.tiempo = porcentajes(d.tiempo);
    s.tiempoFecha = fecha(d.tiempoFecha);
    if (d.antes && Object.keys(porcentajes(d.antes.tiempo)).length) s.antes = { fecha: fecha(d.antes.fecha), tiempo: porcentajes(d.antes.tiempo) };
    s.brujulas = s.brujulas.map((v, i) => {
      const b = d.brujulas?.[i];
      const m = b?.marca;
      return { valor: nota(b?.valor), marca: Number.isFinite(m?.x) && Number.isFinite(m?.y) ? dentro(m.x, m.y) : null, acciones: [0, 1].map((j) => nota(b?.acciones?.[j])) };
    });
    return s;
  }
  // La X de la brújula: de -1 a 1 en cada eje (norte arriba) y siempre dentro del círculo.
  function dentro(x, y) {
    const r = Math.hypot(x, y);
    const k = r > 0.8 ? 0.8 / r : 1;
    return { x: Math.round(x * k * 100) / 100, y: Math.round(y * k * 100) / 100 };
  }
  const VISTAS = ['intro', 'matrix', 'tiempo', 'brujulas'];
  try { E = limpiar(JSON.parse(localStorage.getItem(LLAVE) || '{}')); } catch { /* guardado ilegible: se empieza de cero */ }
  const guardar = () => { try { localStorage.setItem(LLAVE, JSON.stringify(E)); } catch { /* sin espacio o modo privado */ } };

  // Idioma de lo que se ve grande: inglés, o español cuando la sesión es solo en español.
  const soloEs = () => E.modo === 'es';
  const L = (en, es) => (soloEs() ? es : en);
  const lengua = () => (soloEs() ? 'es' : 'en');
  const hoyISO = () => { const h = new Date(); return [h.getFullYear(), h.getMonth() + 1, h.getDate()].map((n) => String(n).padStart(2, '0')).join('-'); };
  const diaCorto = (iso) => (iso ? new Date(iso + 'T12:00:00').toLocaleDateString(L('en-US', 'es'), { month: 'short', day: 'numeric' }) : L('Before', 'Antes'));
  const nombreLoop = () => (soloEs() ? E.loop.es || E.loop.en : E.loop.en || E.loop.es);

  // ---------- Aviso breve, con deshacer ----------
  let relojTostada;
  function avisar(texto, accion, alPulsar) {
    const t = $('#tostada');
    t.replaceChildren(crear('span', { textContent: texto }));
    if (accion) t.append(crear('button', { type: 'button', textContent: accion, alClick: () => { t.hidden = true; alPulsar(); } }));
    t.hidden = false;
    clearTimeout(relojTostada);
    relojTostada = setTimeout(() => { t.hidden = true; }, 8000);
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
    if (soloEs()) { Object.assign(nota, { es: nota.es[0].toUpperCase() + nota.es.slice(1), en: '', estado: 'local' }); guardar(); pintar(nota); return; } // nada sale del navegador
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
    const lista = nota.estado === 'ok' && !soloEs();
    const en = crear('button', { type: 'button', clase: 'nota__en', lang: lista ? 'en' : 'es', title: soloEs() ? 'Corregir' : 'Corregir el inglés', textContent: lista ? nota.en : nota.es || nota.en });
    if (soloEs()) en.addEventListener('click', () => editarEnSitio(en, nota.es, 'Nota', (v) => { nota.es = v; traducirNota(nota, campo, pintar); }));
    else en.addEventListener('click', () => editarEnSitio(en, nota.en || '', 'Inglés', (v) => {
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
    if (!soloEs() && (nota.estado === 'error' || nota.estado === 'local')) {
      textos.append(crear('span', { clase: 'nota__error' }, 'Sin traducir. ', crear('button', { type: 'button', clase: 'enlace', textContent: nota.estado === 'local' ? 'Traducir' : 'Reintentar', alClick: () => traducirNota(nota, campo, pintar) })));
    }
    const n = crear(etiqueta, { clase: 'nota' }, textos,
      crear('button', { type: 'button', clase: 'nota__x', 'aria-label': `Borrar: ${nota.es}`, title: 'Borrar', innerHTML: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M7 7l10 10M17 7 7 17"/></svg>', alClick: borrar }));
    n.dataset.estado = soloEs() ? 'ok' : nota.estado;
    return n;
  }
  // Mientras Leo escribe se adelanta la traducción, para que al presionar Enter ya esté lista.
  function adelantar(input, salida, campo) {
    let reloj;
    input.addEventListener('input', () => {
      clearTimeout(reloj);
      const texto = input.value.replace(/\s+/g, ' ').trim();
      if (texto.length < 4 || soloEs()) { salida.textContent = ''; return; }
      reloj = setTimeout(() => {
        traducir(texto, campo).then((r) => { if (input.value.replace(/\s+/g, ' ').trim() === texto) salida.textContent = r.en; }).catch(() => {});
      }, 550);
    });
  }

  // ---------- Navegación ----------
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
  function pintarFichas() {
   $('#fichas').replaceChildren();
   for (const [pasos, cx, y, ingles, tono] of FICHAS) {
    const texto = L(ingles, FICHAS_ES[ingles]);
    const ancho = texto.length * 11.6 + 44;
    const x = Math.max(ancho / 2 + 30, Math.min(1170 - ancho / 2, cx));
    const g = svg('g', { class: `ficha ficha--${tono}`, 'data-en': pasos });
    const t = svg('text', { x, y: y + 7 });
    t.textContent = texto;
    g.append(svg('rect', { x: x - ancho / 2, y: y - 22, width: ancho, height: 44, rx: 22 }), t);
    $('#fichas').append(g);
   }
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
    const [en, sub] = L(PASOS, PASOS_ES)[E.paso];
    $('#intro-en').textContent = en;
    $('#intro-sub').textContent = sub;
    $('#intro-en').lang = $('#intro-sub').lang = lengua();
    $('#intro-es').textContent = PASOS[E.paso][2];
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
        crear('span', { clase: 'cuad__titulo', lang: lengua(), textContent: L(c.en, c.es) }),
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
      crear('h2', { clase: 'cuad__titulo', lang: lengua(), textContent: L(c.en, c.es) }),
      crear('p', { clase: 'cuad__sub es', textContent: c.es }),
      crear('ul', { clase: 'notas' }), form, previa);
    if (id === 'acciones') caja.append(crear('button', { type: 'button', clase: 'abre-ayuda', id: 'abre-ayuda', hidden: true, lang: lengua(), textContent: L('Does it help?', '¿Me ayuda?'), title: 'Preguntar si ayuda a corto y a largo plazo', alClick: abrirAyuda }));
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
    if (id === 'acciones') $('#abre-ayuda').hidden = notas.length === 0;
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

  // Preguntas de utilidad: un botoncito abre la ventanita, y adentro se puede ver acción por acción.
  function abrirAyuda() {
    pintarAyuda();
    verFino(E.cuad.acciones.some((n) => typeof n.corto === 'boolean' || typeof n.largo === 'boolean'));
    $('#dlg-fino').showModal();
  }
  function verFino(abrir) {
    if (abrir) pintarFino();
    $('#fino').hidden = !abrir;
    $('#ver-fino').setAttribute('aria-expanded', String(abrir));
    $('#ver-fino').textContent = abrir ? 'Ocultar acción por acción' : 'Ver acción por acción';
  }
  $('#ver-fino').addEventListener('click', () => verFino($('#fino').hidden));
  function pintarAyuda() {
    const caja = $('#ayuda');
    const fila = (plazo, en, es) => {
      const botones = siNo(E.ayuda[plazo], (v) => responder(plazo, v));
      const f = crear('div', { clase: 'ayuda__fila', 'aria-label': es }, crear('span', {}, crear('b', { lang: lengua(), textContent: L(en, es) }), crear('small', { clase: 'es', textContent: es })), ...botones);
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
    if (cierre) caja.append(crear('p', { clase: 'ayuda__cierre', lang: lengua() }, L(...cierre), crear('small', { clase: 'es', lang: 'es', textContent: cierre[1] })));
    if (!E.loop.visible || !nombreLoop()) caja.append(crear('button', { type: 'button', clase: 'btn btn--azul', textContent: E.loop.visible ? 'Ponerle nombre al loop' : 'Dibujar el loop', alClick: () => {
      $('#dlg-fino').close();
      if (!E.loop.visible) mostrarLoop();
      else panelLoop(true);
    } }));
  }
  // Par de botones Sí / No; volver a tocar el elegido lo borra.
  const siNo = (actual, alElegir) => [[true, L('Yes', 'Sí')], [false, 'No']].map(([v, t]) => {
    const b = crear('button', { type: 'button', lang: lengua(), textContent: t, alClick: () => alElegir(v) });
    b.setAttribute('aria-pressed', String(actual === v));
    return b;
  });
  // Ventanita opcional: las mismas dos preguntas, para cada acción por separado.
  function pintarFino() {
    const cab = (en, es) => crear('span', { clase: 'fino__cab', lang: lengua() }, L(en, es), crear('small', { clase: 'es', lang: 'es', textContent: es }));
    const filas = E.cuad.acciones.flatMap((nota, i) => [
      crear('p', { clase: 'fino__accion' }, crear('b', { lang: lengua(), textContent: L(nota.en || nota.es, nota.es || nota.en) }), ...(nota.en ? [crear('small', { clase: 'es', lang: 'es', textContent: nota.es })] : [])),
      ...[['corto', 'a corto plazo'], ['largo', 'a largo plazo']].map(([plazo, es]) => {
        const grupo = crear('div', { clase: 'fino__par', 'aria-label': `${nota.es}: ¿ayuda ${es}?` }, ...siNo(nota[plazo], (v) => {
          nota[plazo] = nota[plazo] === v ? null : v;
          guardar();
          pintarFino();
          $$('#fino .fino__par')[i * 2 + (plazo === 'largo' ? 1 : 0)].children[v ? 0 : 1].focus();
        }));
        grupo.setAttribute('role', 'group');
        return grupo;
      })]);
    $('#fino').replaceChildren(crear('div', { clase: 'fino' }, crear('span'), cab('Does it help in the short term?', '¿Ayuda a corto plazo?'), cab('Does it help in the long term?', '¿Ayuda a largo plazo?'), ...filas));
  }
  function responder(plazo, valor) {
    E.ayuda[plazo] = E.ayuda[plazo] === valor ? null : valor;
    guardar();
    // Si a largo plazo no ayuda, el loop se dibuja detrás; el nombre se pone al cerrar la ventanita.
    if (E.ayuda.largo === false && E.ayuda.corto !== null && !E.loop.visible) { E.loop.visible = true; guardar(); pintarLoop(); }
    pintarAyuda();
    $$('button', $$('#ayuda .ayuda__fila')[plazo === 'largo' ? 1 : 0])[valor ? 0 : 1].focus();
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
    panelLoop(true);
  }
  function pintarLoop() {
    const { visible, es, opciones } = E.loop;
    const en = nombreLoop();
    $('#loop-ayuda').textContent = soloEs() ? 'Escribe un nombre; si puedes, vuélvelo verbo: «fuxiar», «tortuguear».' : 'Escribe un nombre y lo convierto en verbo en inglés.';
    $('#loop-form button').textContent = soloEs() ? 'Poner nombre' : 'Crear verbo';
    $('#loop').hidden = !visible;
    $('.tablero').classList.toggle('con-loop', visible);
    ajustar();
    const nombre = $('#loop-nombre');
    nombre.textContent = en || L('Name it', 'Ponle nombre');
    nombre.lang = lengua();
    nombre.classList.toggle('loop__nombre--vacio', !en);
    const larga = Math.max(0, ...en.split(/\s|(?<=-)/).map((p) => p.length));
    nombre.dataset.largo = larga > 11 ? 3 : larga > 8 ? 2 : 1;
    $('#loop-es').textContent = E.loop.en ? es : '';
    $('#loop-aro').setAttribute('aria-label', en ? `Loop: ${en}. Cambiar el nombre` : 'Ponerle nombre al loop');
    const elegir = (v) => { E.loop.en = v; guardar(); pintarLoop(); };
    $('#loop-opciones').replaceChildren(...(soloEs() ? [] : opciones).map((o) => {
      const b = crear('button', { type: 'button', lang: 'en', textContent: o, alClick: () => elegir(o) });
      b.setAttribute('aria-pressed', String(o === en));
      return b;
    }));
    if (en && !soloEs()) $('#loop-opciones').append(crear('label', { clase: 'loop__mano' }, 'O escríbelo a mano en inglés', crear('input', { type: 'text', lang: 'en', value: en, maxLength: 40, alChange: (e) => elegir(e.target.value.trim()) })));
  }
  $('#loop-aro').addEventListener('click', () => panelLoop($('#loop-panel').hidden));
  $('#loop-cerrar').addEventListener('click', () => panelLoop(false));
  $('#loop-quitar').addEventListener('click', () => { E.loop = vacio().loop; panelLoop(false); guardar(); pintarLoop(); });
  $('#loop-panel').addEventListener('keydown', (e) => { if (e.key === 'Escape') { panelLoop(false); $('#loop-aro').focus(); } });
  $('#loop-form').addEventListener('submit', async (e) => {
    e.preventDefault();
    const texto = $('#loop-input').value.trim();
    if (!texto) return;
    if (soloEs()) {
      E.loop = { visible: true, es: texto[0].toUpperCase() + texto.slice(1), en: '', opciones: [] };
      guardar();
      pintarLoop();
      panelLoop(false);
      return;
    }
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
    $('#lado-a-en').textContent = ladoA();
    $('#lado-a-en').lang = lengua();
    // Si los porcentajes son de otro día, se pueden responder de nuevo y quedan las marcas de antes.
    const c = $('#comparar');
    c.replaceChildren();
    if (Object.keys(E.tiempo).length && E.tiempoFecha && E.tiempoFecha !== hoyISO()) {
      c.append(crear('p', { textContent: `Estas respuestas son del ${diaLargo(E.tiempoFecha)}.` }), crear('button', { type: 'button', clase: 'btn btn--azul', textContent: 'Responder de nuevo y comparar', alClick: () => {
        E.antes = { fecha: E.tiempoFecha, tiempo: E.tiempo };
        E.tiempo = {};
        guardar();
        pintarTiempo();
      } }));
    } else if (E.antes) {
      c.append(crear('p', { textContent: `La marca amarilla muestra lo respondido el ${diaLargo(E.antes.fecha)}.` }), crear('button', { type: 'button', clase: 'enlace', textContent: 'Quitar la comparación', alClick: () => { const a = E.antes; E.antes = null; guardar(); pintarTiempo(); avisar('Comparación quitada.', 'Deshacer', () => { E.antes = a; guardar(); pintarTiempo(); }); } }));
    }
  }
  const diaLargo = (iso) => (iso ? new Date(iso + 'T12:00:00').toLocaleDateString('es', { day: 'numeric', month: 'long' }) : 'otro día');
  function ladoA() {
    const n = nombreLoop().toLowerCase();
    return n ? L(`Moving away and ${n}`, `Alejarme y ${n}`) : L('Moving away, stuck in the loop', 'Alejarme y quedarme en el loop');
  }
  for (const [id, en, es] of PERIODOS) {
    const a = crear('span', { clase: 'pct pct--a' });
    const b = crear('span', { clase: 'pct pct--b' });
    const rango = crear('input', { type: 'range', min: 0, max: 100, step: 5, 'aria-label': `${es}: porcentaje en el lado A` });
    const titulo = crear('b');
    const marca = crear('span', { clase: 'periodo__antes' });
    const fila = crear('div', { clase: 'periodo' }, crear('div', { clase: 'periodo__t' }, titulo, crear('small', { clase: 'es', textContent: es })), a, crear('div', { clase: 'periodo__barra' }, rango, marca), b);
    const pintar = () => {
      titulo.textContent = L(en, es);
      titulo.lang = lengua();
      const previo = E.antes?.tiempo[id];
      marca.hidden = typeof previo !== 'number';
      if (!marca.hidden) { marca.style.setProperty('--antes', previo / 100); marca.textContent = `${diaCorto(E.antes.fecha)}: ${previo}%`; }
      const v = E.tiempo[id];
      const puesto = typeof v === 'number';
      fila.classList.toggle('periodo--vacio', !puesto);
      rango.value = puesto ? v : 50;
      rango.style.setProperty('--a', rango.value + '%');
      a.textContent = puesto ? `${v}%` : '–';
      b.textContent = puesto ? `${100 - v}%` : '–';
      rango.setAttribute('aria-valuetext', puesto ? `${v}% lado A, ${100 - v}% lado B` : 'Sin responder');
    };
    const poner = () => { E.tiempo[id] = Number(rango.value); E.tiempoFecha = hoyISO(); guardar(); pintar(); };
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
  // La brújula se toca (o se arrastra) para poner la X: norte, vivo este valor; sur, estoy lejos.
  function dibujoBrujula(b, i) {
    const s = svg('svg', { viewBox: '-120 -120 240 240', class: 'rosa', tabindex: 0, role: 'slider', 'aria-valuemin': 0, 'aria-valuemax': 100, 'aria-label': `Dónde estoy en el valor ${i + 1}: sur a norte. Flechas para mover la X.` });
    s.innerHTML = '<circle class="rosa__aro" r="108"/><path class="rosa__rayas" d="M0-100v10M0 100v-10M-100 0h10M100 0h-10M71-71l-5 5M-71-71l5 5M71 71l-5-5M-71 71l5-5"/>'
      + '<g class="rosa__aguja"><path d="M0-58 13 0h-26Z"/><path d="M0 58-13 0h26Z"/></g>';
    for (const [x, y, t] of [[0, -74, 'N'], [0, 74, 'S'], [76, 0, 'E'], [-76, 0, L('W', 'O')]]) { const n = svg('text', { x, y: y + 6.5, class: t === 'N' ? 'rosa__n' : '' }); n.textContent = t; s.append(n); }
    const equis = svg('g', { class: 'rosa__x' });
    equis.innerHTML = '<path d="M-13-13 13 13M13-13-13 13"/><path d="M-13-13 13 13M13-13-13 13"/>';
    s.append(equis);
    const quitar = crear('button', { type: 'button', clase: 'enlace', textContent: 'Quitar la X', alClick: () => { b.marca = null; guardar(); pintar(); s.focus(); } });
    const pintar = () => {
      const m = b.marca;
      equis.style.display = m ? '' : 'none';
      if (m) equis.setAttribute('transform', `translate(${m.x * 108} ${-m.y * 108})`);
      quitar.classList.toggle('invisible', !m);
      const pct = m ? Math.round((m.y / 0.8 + 1) * 50) : 50;
      s.setAttribute('aria-valuenow', pct);
      s.setAttribute('aria-valuetext', m ? (pct > 60 ? 'Más al norte' : pct < 40 ? 'Más al sur' : 'A medio camino') : 'Sin marcar');
    };
    const poner = (x, y) => { b.marca = dentro(x, y); guardar(); pintar(); };
    const desde = (e) => { const r = s.getBoundingClientRect(); const k = 240 / r.width / 108; poner((e.clientX - r.left - r.width / 2) * k, -(e.clientY - r.top - r.height / 2) * k); };
    s.addEventListener('pointerdown', (e) => { if (e.button) return; s.setPointerCapture(e.pointerId); desde(e); });
    s.addEventListener('pointermove', (e) => { if (s.hasPointerCapture(e.pointerId)) desde(e); });
    s.addEventListener('keydown', (e) => {
      const d = { ArrowUp: [0, 0.1], ArrowDown: [0, -0.1], ArrowLeft: [-0.1, 0], ArrowRight: [0.1, 0] }[e.key];
      if (!d) { if ((e.key === 'Delete' || e.key === 'Backspace') && b.marca) quitar.click(); return; }
      e.preventDefault();
      const m = b.marca || { x: 0, y: 0 };
      poner(m.x + d[0], m.y + d[1]);
    });
    pintar();
    const guia = (en, es, clase) => crear('p', { clase: 'rosa__guia ' + clase, lang: lengua() }, L(en, es), crear('small', { clase: 'es', lang: 'es', textContent: es }));
    return crear('div', { clase: 'rosa__caja' },
      crear('h3', { lang: lengua() }, L('Where am I today? Mark it with an X', '¿Dónde estoy hoy? Márcalo con una X'), crear('small', { clase: 'es', lang: 'es', textContent: '¿Dónde estoy hoy? Márcalo con una X' })),
      guia('North: I’m living this value', 'Norte: estoy viviendo este valor', ''), s,
      guia('South: I’m far from it', 'Sur: estoy lejos de él', ''), quitar);
  }
  function pintarBrujulas() {
    $('#brujulas').replaceChildren(...E.brujulas.map((b, i) => crear('section', { clase: 'brujula' },
      crear('h2', { lang: lengua() }, L(`Value ${i + 1}`, `Valor ${i + 1}`), crear('small', { clase: 'es', lang: 'es', textContent: `Valor ${i + 1}` })),
      campoBrujula(() => b.valor, (n) => { b.valor = n; }, 'valor', ['Ej.: ser un padre presente', 'Ej.: honestidad', 'Ej.: cuidar mi salud'][i], `Valor ${i + 1}, en español`),
      dibujoBrujula(b, i),
      crear('h3', { lang: lengua() }, L('Two actions that take me north', 'Dos acciones que me llevan al norte'), crear('small', { clase: 'es', lang: 'es', textContent: 'Dos acciones que me llevan al norte' })),
      ...[0, 1].map((j) => campoBrujula(() => b.acciones[j], (n) => { b.acciones[j] = n; }, 'accion', j ? 'Segunda acción' : 'Primera acción', `Acción ${j + 1} del valor ${i + 1}, en español`)))));
  }

  // ---------- Descarga ----------
  let lienzo = null;
  let turno = 0;
  const tipoPng = () => $('input[name="tipo"]:checked')?.value || 'matrix';
  async function previaPng() {
    const mio = ++turno;
    const c = await window.MatrixImagen.dibujar(tipoPng(), E, { es: E.pngEs && !soloEs(), L, ladoA: ladoA(), loop: nombreLoop(), diaCorto, nombre: E.nombre, cuadrantes: CUADRANTES, periodos: PERIODOS });
    if (mio !== turno) return;
    lienzo = c;
    $('#previa-png').replaceChildren(c);
    const notas = [...Object.values(E.cuad).flat(), ...E.brujulas.flatMap((b) => [b.valor, ...b.acciones])].filter(Boolean);
    const faltan = soloEs() ? 0 : notas.filter((n) => n.estado !== 'ok').length;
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
  function bajar(url, archivo) {
    const a = crear('a', { href: url, download: archivo });
    document.body.append(a);
    a.click();
    a.remove();
    setTimeout(() => URL.revokeObjectURL(url), 10000);
  }
  $('#form-png').addEventListener('submit', async (e) => {
    e.preventDefault();
    const url = URL.createObjectURL(await aBlob());
    const nombre = { matrix: 'matrix', tiempo: L('side-a-side-b', 'lado-a-lado-b'), brujulas: L('compasses', 'brujulas'), todo: L('matrix-full', 'matrix-completa') }[tipoPng()];
    bajar(url, `${nombre}-${hoyISO()}.png`);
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
  function empezar() {
    const { modo, verEs, pngEs } = E;
    E = Object.assign(vacio(), { modo, verEs, pngEs });
    memoria.clear();
    guardar();
    $('#dlg-nueva').close();
    panelLoop(false);
    todo();
  }
  $('#nueva').addEventListener('click', () => $('#dlg-nueva').showModal());
  $('#nueva-si').addEventListener('click', empezar);
  $('#nueva-guardar').addEventListener('click', () => { guardarArchivo(); empezar(); });

  // El menú «Sesión» se cierra al elegir, al tocar fuera o con Escape.
  const menu = $('#menu');
  menu.addEventListener('click', (e) => { if (e.target.closest('.menu__lista button')) menu.open = false; });
  document.addEventListener('pointerdown', (e) => { if (menu.open && !menu.contains(e.target)) menu.open = false; });
  menu.addEventListener('keydown', (e) => { if (e.key === 'Escape' && menu.open) { menu.open = false; $('summary', menu).focus(); } });

  // La sesión completa va a un archivo en el equipo de Leo; nada se guarda en el servidor.
  function guardarArchivo() {
    const datos = JSON.stringify({ tipo: 'matrix-leo', version: 1, guardado: hoyISO(), sesion: limpiar(E) }, null, 1);
    const quien = E.nombre.normalize('NFD').replace(/[^a-zA-Z0-9]+/g, '-').replace(/^-|-$/g, '').toLowerCase();
    bajar(URL.createObjectURL(new Blob([datos], { type: 'application/json' })), `matrix-${quien || 'sesion'}-${hoyISO()}.json`);
    avisar('Sesión guardada en tus descargas.');
  }
  $('#guardar').addEventListener('click', guardarArchivo);
  $('#abrir').addEventListener('click', () => $('#archivo').click());
  $('#archivo').addEventListener('change', async (e) => {
    const archivo = e.target.files[0];
    e.target.value = '';
    if (!archivo) return;
    let d = null;
    try { if (archivo.size < 2e6) d = JSON.parse(await archivo.text()); } catch { /* se avisa abajo */ }
    if (d?.tipo !== 'matrix-leo' || !d.sesion) { avisar('Ese archivo no es una sesión de la Matrix.'); return; }
    const anterior = E;
    const poner = (sesion) => { E = sesion; guardar(); panelLoop(false); todo(); retomar(); };
    poner(limpiar(d.sesion));
    avisar('Sesión abierta.', 'Volver a la anterior', () => poner(anterior));
  });

  function idioma() {
    document.body.classList.toggle('sin-es', !E.verEs || soloEs());
    document.body.classList.toggle('solo-es', soloEs());
    $('#idioma').value = soloEs() ? 'es' : E.verEs ? 'ambos' : 'en';
    $('#png-es-l').hidden = soloEs();
    for (const n of $$('[data-esp]')) {
      n.dataset.eng ??= n.textContent;
      n.textContent = L(n.dataset.eng, n.dataset.esp);
      if (n.hasAttribute('lang')) n.lang = lengua();
    }
    pintarFichas();
    ajustar();
  }
  $('#idioma').addEventListener('change', (e) => {
    const antes = E.modo;
    E.modo = e.target.value === 'es' ? 'es' : 'en';
    if (E.modo === 'en') E.verEs = e.target.value === 'ambos';
    guardar();
    if (E.modo === antes) { idioma(); return; }
    panelLoop(false);
    todo();
    // Lo escrito en «solo español» no se manda a traducir sin que Leo lo pida.
    const pendientes = porTraducir().filter(([n]) => n.estado === 'local').length;
    if (!soloEs() && pendientes) avisar(pendientes === 1 ? 'Hay 1 nota solo en español.' : `Hay ${pendientes} notas solo en español.`, 'Traducir', () => { for (const [n, campo, pintar] of porTraducir()) traducirNota(n, campo, pintar); });
  });
  const porTraducir = () => [
    ...Object.keys(CUADRANTES).flatMap((id) => E.cuad[id].map((n) => [n, id, () => pintarNotas(id)])),
    ...E.brujulas.flatMap((b) => [[b.valor, 'valor', pintarBrujulas], [b.acciones[0], 'accion', pintarBrujulas], [b.acciones[1], 'accion', pintarBrujulas]]),
  ].filter(([n]) => n && n.estado !== 'ok');

  // ---------- Mirar el mapa con distancia ----------
  let preguntaYo = 0;
  function pintarYo(n) {
    preguntaYo = Math.max(0, Math.min(PREGUNTAS_YO.length - 1, n));
    const [en, es] = PREGUNTAS_YO[preguntaYo];
    $('#yo-en').textContent = L(en, es);
    $('#yo-en').lang = lengua();
    $('#yo-es').textContent = es;
    $('#yo-cuenta').textContent = `${preguntaYo + 1} / ${PREGUNTAS_YO.length}`;
    $('#yo-atras').disabled = preguntaYo === 0;
    $('#yo-sig').disabled = preguntaYo === PREGUNTAS_YO.length - 1;
  }
  $('#yo').addEventListener('click', () => { pintarYo(0); $('#dlg-yo').showModal(); $('#yo-sig').focus(); });
  $('#yo-atras').addEventListener('click', () => pintarYo(preguntaYo - 1));
  $('#yo-sig').addEventListener('click', () => pintarYo(preguntaYo + 1));
  $('#dlg-yo').addEventListener('keydown', (e) => { if (e.key === 'ArrowRight') pintarYo(preguntaYo + 1); if (e.key === 'ArrowLeft') pintarYo(preguntaYo - 1); });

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
  // Lo que quedó a medio traducir al cerrar la página se retoma.
  function retomar() { for (const [n, campo, pintar] of porTraducir()) if (n.estado === 'trad') traducirNota(n, campo, pintar); }
  todo();
  retomar();
})();
