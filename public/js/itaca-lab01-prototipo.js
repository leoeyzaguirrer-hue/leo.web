// Prototipo funcional del Laboratorio 01 · Equivalencia de estímulos (espacio ITACA).
// Sin diseño definitivo: sirve para probar la lógica y los tiempos del experimento en clase.
// Especificación: docs/itaca/contenido/01-equivalencia.md, página "1 · El experimento".
// Respeta la CSP de la web: sin onclick, sin scripts ni estilos en línea.
// Modo rápido para probarlo: añade ?demo a la dirección (bloques más cortos).
(() => {
  'use strict';

  const raiz = document.querySelector('[data-lab01]');
  if (!raiz) return;

  const DEMO = new URLSearchParams(location.search).has('demo');
  const REPS = DEMO ? 1 : 2; // veces que aparece cada muestra en un bloque de entrenamiento
  const MAX_BLOQUES = 5; // bloques sin criterio antes de ofrecer la ayuda
  const CLAVE_GUARDADO = 'itaca-lab01-prototipo';
  const SVGNS = 'http://www.w3.org/2000/svg';

  // ---------- Estímulos ----------
  // A y C: figuras abstractas (provisionales, se reemplazan por las de Claude Design).
  // B y D: sílabas sin significado.
  const FIGURAS = {
    A1: { nombre: 'figura espiral', d: 'M20 20 m-3 0 a3 3 0 1 1 6 0 a6 6 0 1 1 -12 0 a9 9 0 1 1 18 0 a12 12 0 1 1 -24 0' },
    A2: { nombre: 'figura ondulada', d: 'M5 24 Q12 6 20 20 T35 16' },
    A3: { nombre: 'figura de reloj de arena', d: 'M10 8 H30 L10 32 H30 Z' },
    C1: { nombre: 'figura de asterisco', d: 'M7 20 H33 M20 7 V33 M11 11 L29 29' },
    C2: { nombre: 'figura de rombo con línea', d: 'M20 5 L35 20 L20 35 L5 20 Z M20 13 V27' },
    C3: { nombre: 'figura de arco', d: 'M8 33 V16 A12 12 0 0 1 32 16 V33' },
  };
  const SILABAS = { B1: 'VEK', B2: 'ZOF', B3: 'DAJ', D1: 'PIM', D2: 'TUK', D3: 'NOF' };
  const CLASES = [1, 2, 3];

  const TIPOS = {
    entrenada: 'Entrenadas',
    reflexividad: 'Reflexividad',
    simetria: 'Simetría',
    transitividad: 'Transitividad',
    equivalencia: 'Equivalencia',
  };

  const PREDICCIONES = {
    azar: 'Responderé al azar: no tengo forma de saberlo.',
    algunos: 'Acertaré algunos.',
    casi: 'Acertaré casi todos.',
  };

  // ---------- Estado ----------
  const estado = {
    prediccion: null,
    registro: [], // un objeto por ensayo
    entrenamientos: {}, // fase → { bloques, ayuda }
    conjuntos: ['A', 'B'],
    entrenadas: [], // pares [muestra, comparación], por ejemplo ['A', 'B']
  };
  let manejadorTecla = null;
  document.addEventListener('keydown', (e) => manejadorTecla && manejadorTecla(e));

  // ---------- Utilidades ----------
  const esperar = (ms) => new Promise((r) => setTimeout(r, ms));

  function barajar(lista) {
    const a = lista.slice();
    for (let i = a.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [a[i], a[j]] = [a[j], a[i]];
    }
    return a;
  }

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

  const media = (xs) => (xs.length ? xs.reduce((a, b) => a + b, 0) / xs.length : 0);
  const seg = (ms) => (ms / 1000).toFixed(1).replace('.', ',') + ' s';

  function crearEstimulo(id, extraClase = '') {
    if (FIGURAS[id]) {
      const s = svg('svg', { viewBox: '0 0 40 40', width: '100%', height: '100%', 'aria-hidden': 'true', focusable: 'false' });
      s.append(svg('path', { d: FIGURAS[id].d, class: 'estimulo__trazo' }));
      return el('span', { class: `estimulo estimulo--figura ${extraClase}`, role: 'img', 'aria-label': FIGURAS[id].nombre }, s);
    }
    return el('span', { class: `estimulo estimulo--silaba ${extraClase}`, text: SILABAS[id] });
  }

  function guardar() {
    try {
      localStorage.setItem(
        CLAVE_GUARDADO,
        JSON.stringify({ fecha: new Date().toISOString(), prediccion: estado.prediccion, entrenamientos: estado.entrenamientos, registro: estado.registro }),
      );
    } catch {
      /* sin almacenamiento disponible: no pasa nada */
    }
  }

  // ---------- Pantallas ----------
  function pantalla(...hijos) {
    manejadorTecla = null;
    raiz.replaceChildren(...hijos);
    const foco = raiz.querySelector('h2, h3');
    if (foco) {
      foco.setAttribute('tabindex', '-1');
      foco.focus({ preventScroll: true });
      raiz.scrollIntoView({ block: 'start', behavior: 'smooth' });
    }
  }

  // Tarjeta de texto con botones. Devuelve el valor del botón elegido.
  function tarjeta({ etiqueta, titulo, cuerpo = [], botones = [{ texto: 'Continuar', valor: true }], extra = null }) {
    return new Promise((resolver) => {
      const fila = el(
        'div',
        { class: 'proto-botones' },
        botones.map((b) => {
          const btn = el('button', { type: 'button', class: `btn ${b.clase || 'btn--blue'}`, text: b.texto });
          btn.addEventListener('click', () => resolver(b.valor));
          return btn;
        }),
      );
      pantalla(
        el(
          'div',
          { class: 'proto-tarjeta' },
          etiqueta && el('p', { class: 'proto-etiqueta', text: etiqueta }),
          el('h2', { class: 'proto-titulo', text: titulo }),
          cuerpo.map((c) => (typeof c === 'string' ? el('p', { text: c }) : c)),
          extra,
          fila,
        ),
      );
    });
  }

  // ---------- Ensayos ----------
  // relaciones: [{ m: 'A', c: 'B', tipo: 'entrenada' }]. Cada relación produce un ensayo por clase y repetición.
  function crearBloque(relaciones, reps = 1) {
    const base = [];
    for (const r of relaciones)
      for (const k of CLASES)
        for (let i = 0; i < reps; i++) base.push({ muestra: r.m + k, correcta: r.c + k, conjunto: r.c, tipo: r.tipo, rel: r.m + '–' + r.c });

    // Orden aleatorio sin repetir la misma muestra dos veces seguidas.
    let orden = barajar(base);
    for (let intento = 0; intento < 300; intento++) {
      if (orden.every((t, i) => i === 0 || t.muestra !== orden[i - 1].muestra)) break;
      orden = barajar(base);
    }
    // Posición de la respuesta correcta equilibrada entre las tres posiciones.
    const posiciones = barajar(orden.map((_, i) => i % 3));
    return orden.map((t, i) => {
      const comparaciones = barajar(CLASES.map((k) => t.conjunto + k).filter((id) => id !== t.correcta));
      comparaciones.splice(posiciones[i], 0, t.correcta);
      return { ...t, comparaciones };
    });
  }

  function presentarEnsayo(t, opts) {
    return new Promise((resolver) => {
      const progreso = el('p', {
        class: 'proto-progreso',
        text: `${opts.titulo}${opts.bloque ? ` · Bloque ${opts.bloque}` : ''} · Ensayo ${opts.indice + 1} de ${opts.total}`,
      });
      const feedback = el('p', { class: 'proto-feedback', 'aria-live': 'polite' });
      const botones = t.comparaciones.map((id, i) => {
        const b = el('button', { type: 'button', class: 'proto-comparacion', 'aria-keyshortcuts': String(i + 1) }, crearEstimulo(id), el('span', { class: 'proto-tecla', text: String(i + 1) }));
        b.addEventListener('click', () => elegir(id, b));
        return b;
      });
      const inicio = performance.now();
      let respondido = false;

      function elegir(id, boton) {
        if (respondido) return;
        respondido = true;
        manejadorTecla = null;
        const latencia = performance.now() - inicio;
        botones.forEach((b) => (b.disabled = true));
        boton.classList.add('proto-comparacion--elegida');
        resolver({ eleccion: id, latencia, feedback, boton });
      }

      pantalla(
        el(
          'div',
          { class: 'proto-ensayo' },
          progreso,
          opts.ayuda && ayudaPares(opts.relacionesAyuda),
          el('div', { class: 'proto-muestra' }, crearEstimulo(t.muestra, 'estimulo--grande')),
          el('p', { class: 'proto-instruccion', text: '¿Cuál va con este?' }),
          el('div', { class: 'proto-comparaciones' }, botones),
          feedback,
        ),
      );
      manejadorTecla = (e) => {
        const i = Number(e.key) - 1;
        if (i >= 0 && i < botones.length) {
          e.preventDefault();
          elegir(t.comparaciones[i], botones[i]);
        }
      };
    });
  }

  function ayudaPares(relaciones) {
    const lista = el('div', { class: 'proto-ayuda' }, el('p', { class: 'proto-ayuda__titulo', text: 'Ayuda: estas son las combinaciones' }));
    for (const r of relaciones)
      for (const k of CLASES) lista.append(el('span', { class: 'proto-ayuda__par' }, crearEstimulo(r.m + k, 'estimulo--chico'), ' → ', crearEstimulo(r.c + k, 'estimulo--chico')));
    return lista;
  }

  async function ejecutarBloque(ensayos, opts) {
    const resultados = [];
    for (let i = 0; i < ensayos.length; i++) {
      const t = ensayos[i];
      const r = await presentarEnsayo(t, { ...opts, indice: i, total: ensayos.length });
      const acierto = r.eleccion === t.correcta;
      const reg = {
        fase: opts.fase,
        bloque: opts.bloque || 1,
        tipo: t.tipo,
        rel: t.rel,
        muestra: t.muestra,
        correcta: t.correcta,
        eleccion: r.eleccion,
        acierto,
        latencia: Math.round(r.latencia),
        ayuda: Boolean(opts.ayuda),
      };
      estado.registro.push(reg);
      resultados.push(reg);
      if (opts.feedback) {
        r.feedback.textContent = acierto ? 'Correcto.' : 'No es esa.';
        r.feedback.classList.add(acierto ? 'proto-feedback--bien' : 'proto-feedback--mal');
        r.boton.classList.add(acierto ? 'proto-comparacion--bien' : 'proto-comparacion--mal');
        await esperar(acierto ? 800 : 1300);
      } else {
        await esperar(150);
      }
      raiz.replaceChildren(); // breve pantalla en blanco entre ensayos
      await esperar(opts.feedback ? 350 : 500);
    }
    guardar();
    return resultados;
  }

  // Entrena hasta cumplir el criterio: un bloque completo sin errores.
  async function entrenar({ fase, titulo, relaciones, reps = REPS, maxBloques = MAX_BLOQUES }) {
    let bloque = 0;
    let ayuda = false;
    for (;;) {
      bloque++;
      if (!ayuda && bloque > maxBloques) {
        ayuda = true;
        await tarjeta({
          etiqueta: titulo,
          titulo: 'Te damos una ayuda',
          cuerpo: ['Esta parte está costando. En los próximos ensayos verás arriba las combinaciones correctas. Úsalas para aprenderlas.'],
        });
      }
      const res = await ejecutarBloque(crearBloque(relaciones, reps), { fase, titulo, bloque, feedback: true, ayuda, relacionesAyuda: relaciones });
      const aciertos = res.filter((r) => r.acierto).length;
      if (aciertos === res.length) {
        estado.entrenamientos[fase] = { bloques: bloque, ayuda };
        return;
      }
      await tarjeta({
        etiqueta: titulo,
        titulo: `Bloque ${bloque}: ${aciertos} de ${res.length}`,
        cuerpo: ['Para seguir hay que completar un bloque sin errores. Vamos con otro bloque.'],
        botones: [{ texto: 'Otro bloque', valor: true }],
      });
    }
  }

  // ---------- La red ----------
  const POS_X = { A: 70, B: 210, C: 350, D: 490 };
  const POS_Y = { 1: 80, 2: 235, 3: 390 };
  const R = 26;
  const ORDEN = ['A', 'B', 'C', 'D'];

  // Resultado de las pruebas por dirección: "B1>A1" → true/false.
  function resultadosPrueba() {
    const m = new Map();
    for (const r of estado.registro) if (r.fase.startsWith('prueba')) m.set(`${r.muestra}>${r.correcta}`, r.acierto);
    return m;
  }

  function contarRed(n) {
    return { entrenadas: (n - 1) * 3, derivadas: (n - 1) ** 2 * 3, reflexividad: n * 3 };
  }

  // Dibuja la red. Con `animar`, las líneas derivadas aparecen una a una.
  function dibujarRed({ animar = false } = {}) {
    const ancho = estado.conjuntos.includes('D') ? 560 : 420;
    const s = svg('svg', { viewBox: `0 0 ${ancho} 460`, class: 'red', role: 'img', 'aria-label': 'Red de relaciones entre los estímulos' });
    const defs = svg('defs');
    for (const [id, clase] of [
      ['m-entrenada', 'red-punta--entrenada'],
      ['m-derivada', 'red-punta--derivada'],
      ['m-fallo', 'red-punta--fallo'],
    ]) {
      const mk = svg('marker', { id, viewBox: '0 0 10 10', refX: '9', refY: '5', markerWidth: '7', markerHeight: '7', orient: 'auto' });
      mk.append(svg('path', { d: 'M0 0 L10 5 L0 10 z', class: clase }));
      defs.append(mk);
    }
    s.append(defs);

    const capaLineas = svg('g');
    const capaNodos = svg('g');
    s.append(capaLineas, capaNodos);
    const pruebas = resultadosPrueba();
    const derivadas = [];

    const estilo = (ok) => (ok ? ['red-linea--derivada', 'url(#m-derivada)'] : ['red-linea--fallo', 'url(#m-fallo)']);

    for (const k of CLASES) {
      const y = POS_Y[k];
      const visibles = ORDEN.filter((c) => estado.conjuntos.includes(c));

      // Reflexividad (solo se prueba en A).
      const refl = pruebas.get(`A${k}>A${k}`);
      if (refl !== undefined) {
        const x = POS_X.A;
        const [clase, punta] = estilo(refl);
        derivadas.push(svg('path', { d: `M${x - 10} ${y - R + 2} C${x - 26} ${y - R - 34} ${x + 26} ${y - R - 34} ${x + 10} ${y - R + 2}`, class: `red-linea ${clase}`, 'marker-end': punta }));
      }

      for (let i = 0; i < visibles.length; i++)
        for (let j = i + 1; j < visibles.length; j++) {
          const X = visibles[i];
          const Y = visibles[j];
          const x1 = POS_X[X];
          const x2 = POS_X[Y];
          const entrenada = estado.entrenadas.some(([m, c]) => m === X && c === Y);
          const ida = pruebas.get(`${X}${k}>${Y}${k}`);
          const vuelta = pruebas.get(`${Y}${k}>${X}${k}`);

          if (entrenada) {
            capaLineas.append(svg('line', { x1: x1 + R, y1: y - 5, x2: x2 - R - 2, y2: y - 5, class: 'red-linea red-linea--entrenada', 'marker-end': 'url(#m-entrenada)' }));
            if (vuelta !== undefined) {
              const [clase, punta] = estilo(vuelta);
              derivadas.push(svg('line', { x1: x2 - R, y1: y + 6, x2: x1 + R + 2, y2: y + 6, class: `red-linea ${clase}`, 'marker-end': punta }));
            }
            continue;
          }
          // Relaciones no entrenadas: curvas. A–C y A–D por arriba, B–D por abajo.
          const arriba = X === 'A';
          const altura = Y === 'D' && X === 'A' ? 42 : 26;
          const dir = arriba ? -1 : 1;
          const curva = (desde, hasta, extra) => {
            const h = (altura + extra) * dir;
            const xm = (desde + hasta) / 2;
            const sx = desde + Math.sign(hasta - desde) * R * 0.7;
            const ex = hasta - Math.sign(hasta - desde) * R * 0.75;
            return `M${sx} ${y + dir * R * 0.7} Q${xm} ${y + h * 2} ${ex} ${y + dir * R * 0.75}`;
          };
          if (ida !== undefined) {
            const [clase, punta] = estilo(ida);
            derivadas.push(svg('path', { d: curva(x1, x2, 0), class: `red-linea ${clase}`, 'marker-end': punta }));
          }
          if (vuelta !== undefined) {
            const [clase, punta] = estilo(vuelta);
            derivadas.push(svg('path', { d: curva(x2, x1, 9), class: `red-linea ${clase}`, 'marker-end': punta }));
          }
        }

      for (const c of visibles) {
        const id = c + k;
        const x = POS_X[c];
        const g = svg('g', { class: 'red-nodo' });
        g.append(svg('circle', { cx: x, cy: y, r: R }));
        if (FIGURAS[id]) {
          const p = svg('path', { d: FIGURAS[id].d, transform: `translate(${x - 15} ${y - 15}) scale(0.75)`, class: 'red-nodo__figura' });
          g.append(p);
        } else {
          const t = svg('text', { x, y: y + 5, 'text-anchor': 'middle', class: 'red-nodo__silaba' });
          t.textContent = SILABAS[id];
          g.append(t);
        }
        capaNodos.append(g);
      }
    }

    for (const d of derivadas) {
      if (animar) d.classList.add('red-oculta');
      capaLineas.append(d);
    }
    if (animar)
      barajar(derivadas).forEach((d, i) =>
        setTimeout(() => d.classList.remove('red-oculta'), 400 + i * 160),
      );
    return s;
  }

  function leyenda() {
    const item = (clase, texto) => el('li', {}, el('span', { class: `leyenda__muestra ${clase}`, 'aria-hidden': 'true' }), texto);
    return el(
      'ul',
      { class: 'leyenda' },
      item('leyenda__muestra--entrenada', 'Entrenada'),
      item('leyenda__muestra--derivada', 'Derivada: respondiste bien'),
      item('leyenda__muestra--fallo', 'Derivada: no salió'),
    );
  }

  function cifras(n, probadas) {
    const c = contarRed(n);
    const bien = probadas.filter((r) => r.acierto).length;
    return el(
      'div',
      { class: 'proto-cifras' },
      el('div', { class: 'proto-cifra' }, el('strong', { text: String(c.entrenadas) }), el('span', { text: 'relaciones entrenadas' })),
      el('div', { class: 'proto-cifra proto-cifra--destacada' }, el('strong', { text: String(c.derivadas) }), el('span', { text: `relaciones derivadas (+${c.reflexividad} de reflexividad)` })),
      el('div', { class: 'proto-cifra' }, el('strong', { text: `${bien} de ${probadas.length}` }), el('span', { text: 'relaciones nuevas que respondiste bien en esta prueba' })),
    );
  }

  function tablaCrecimiento() {
    const filas = [3, 4, 5, 10].map((n) => el('tr', {}, el('td', { text: String(n) }), el('td', { text: String(n - 1) }), el('td', { text: String((n - 1) ** 2) })));
    return el(
      'div',
      { class: 'proto-crecimiento' },
      el('h3', { text: 'Cómo crece una clase' }),
      el(
        'table',
        { class: 'proto-tabla' },
        el('thead', {}, el('tr', {}, el('th', { text: 'Miembros por clase' }), el('th', { text: 'Entrenadas' }), el('th', { text: 'Derivadas' }))),
        el('tbody', {}, filas),
      ),
      el('p', { text: 'Las entrenadas crecen de una en una. Las derivadas crecen al cuadrado: con n miembros, (n − 1)².' }),
    );
  }

  // ---------- Fases ----------
  async function faseInicio() {
    const valor = await tarjeta({
      etiqueta: 'Antes de empezar',
      titulo: 'Antes de empezar, una apuesta',
      cuerpo: [
        'Vas a participar en un experimento de aprendizaje. Verás un símbolo arriba y tres opciones abajo. Tu tarea es elegir la opción que va con el símbolo de arriba. Al principio no sabrás cuál es: aprenderás con la retroalimentación.',
        'No hay trucos ni respuestas "lógicas". Las combinaciones son arbitrarias: las decidimos nosotros. Puedes responder con el ratón, tocando la pantalla o con las teclas 1, 2 y 3.',
        el('p', {}, 'Vas a aprender a emparejar algunos símbolos. Después te pediremos emparejamientos que ', el('strong', { text: 'nunca' }), ' te enseñamos. ¿Qué crees que pasará en esos emparejamientos nuevos?'),
      ],
      botones: Object.entries(PREDICCIONES).map(([valor, texto]) => ({ texto, valor, clase: 'btn--outline' })),
    });
    estado.prediccion = valor;
  }

  async function faseEntrenamientoAB() {
    await tarjeta({
      etiqueta: 'Fase 1',
      titulo: 'Aprende a emparejar',
      cuerpo: ['Elige la opción que va con el símbolo de arriba. Al principio tendrás que adivinar. Te diremos si acertaste.'],
      botones: [{ texto: 'Empezar', valor: true }],
    });
    await entrenar({ fase: 'entrenamiento-AB', titulo: 'Fase 1 · Aprende a emparejar', relaciones: [{ m: 'A', c: 'B', tipo: 'entrenada' }] });
    estado.entrenadas.push(['A', 'B']);
    await tarjeta({
      etiqueta: 'Fase 1',
      titulo: 'Aprendiste las primeras tres combinaciones',
      cuerpo: ['Así va tu red: cada línea es una combinación que aprendiste con retroalimentación.'],
      extra: el('div', { class: 'proto-red' }, dibujarRed(), leyenda()),
    });
  }

  async function faseEntrenamientoBC() {
    estado.conjuntos = ['A', 'B', 'C'];
    await tarjeta({
      etiqueta: 'Fase 2',
      titulo: 'Tres combinaciones más',
      cuerpo: ['Ahora vienen símbolos nuevos. Mismo juego: elige la opción que va con el de arriba.'],
      botones: [{ texto: 'Empezar', valor: true }],
    });
    await entrenar({ fase: 'entrenamiento-BC', titulo: 'Fase 2 · Tres combinaciones más', relaciones: [{ m: 'B', c: 'C', tipo: 'entrenada' }] });
    estado.entrenadas.push(['B', 'C']);
    await tarjeta({
      etiqueta: 'Fase 2',
      titulo: 'Ahora se mezclan',
      cuerpo: ['En este bloque se mezclan las combinaciones de las dos fases. También hay que completarlo sin errores.'],
      botones: [{ texto: 'Empezar', valor: true }],
    });
    await entrenar({
      fase: 'entrenamiento-mixto',
      titulo: 'Fase 2 · Bloque mixto',
      relaciones: [
        { m: 'A', c: 'B', tipo: 'entrenada' },
        { m: 'B', c: 'C', tipo: 'entrenada' },
      ],
      maxBloques: 3,
    });
    await tarjeta({
      etiqueta: 'Fase 2',
      titulo: 'Ya conoces seis combinaciones. Ninguna más.',
      extra: el('div', { class: 'proto-red' }, dibujarRed(), leyenda()),
    });
  }

  async function fasePrueba({ fase, etiqueta, titulo, cuerpo, relaciones }) {
    await tarjeta({ etiqueta, titulo, cuerpo, botones: [{ texto: 'Empezar la prueba', valor: true }] });
    return ejecutarBloque(crearBloque(relaciones, 1), { fase, titulo: `${etiqueta} · Prueba`, feedback: false });
  }

  async function fasePrueba1() {
    const res = await fasePrueba({
      fase: 'prueba-1',
      etiqueta: 'Fase 3',
      titulo: 'La prueba',
      cuerpo: [
        el('p', {}, 'Ahora verás emparejamientos que ', el('strong', { text: 'nunca' }), ' te enseñamos. Esta vez ', el('strong', { text: 'no te diremos si aciertas' }), '. Responde lo que te parezca.'),
      ],
      relaciones: [
        { m: 'A', c: 'A', tipo: 'reflexividad' },
        { m: 'B', c: 'A', tipo: 'simetria' },
        { m: 'C', c: 'B', tipo: 'simetria' },
        { m: 'A', c: 'C', tipo: 'transitividad' },
        { m: 'C', c: 'A', tipo: 'equivalencia' },
      ],
    });
    await tarjeta({
      etiqueta: 'Fase 3',
      titulo: 'Mira tu red',
      cuerpo: ['Las líneas que se encienden son relaciones que nadie te enseñó.'],
      extra: el('div', { class: 'proto-red' }, dibujarRed({ animar: true }), leyenda(), cifras(3, res)),
    });
  }

  async function faseExpansion() {
    estado.conjuntos = ['A', 'B', 'C', 'D'];
    await tarjeta({
      etiqueta: 'Fase 4',
      titulo: 'Un eslabón más',
      cuerpo: ['Te enseñaremos solo tres combinaciones nuevas. Fíjate en lo que pasa con tu red.'],
      botones: [{ texto: 'Empezar', valor: true }],
    });
    await entrenar({ fase: 'entrenamiento-CD', titulo: 'Fase 4 · Un eslabón más', relaciones: [{ m: 'C', c: 'D', tipo: 'entrenada' }] });
    estado.entrenadas.push(['C', 'D']);
  }

  async function fasePrueba2() {
    const res = await fasePrueba({
      fase: 'prueba-2',
      etiqueta: 'Fase 5',
      titulo: '¿Hasta dónde llega?',
      cuerpo: ['Otra vez emparejamientos que nunca te enseñamos, y otra vez sin retroalimentación.'],
      relaciones: [
        { m: 'D', c: 'C', tipo: 'simetria' },
        { m: 'B', c: 'D', tipo: 'transitividad' },
        { m: 'D', c: 'B', tipo: 'equivalencia' },
        { m: 'A', c: 'D', tipo: 'transitividad' },
        { m: 'D', c: 'A', tipo: 'equivalencia' },
      ],
    });
    await tarjeta({
      etiqueta: 'Fase 5',
      titulo: 'Tres combinaciones nuevas. Mira cuántas relaciones aparecieron.',
      extra: el('div', { class: 'proto-red' }, dibujarRed({ animar: true }), leyenda(), cifras(4, res), tablaCrecimiento()),
      botones: [{ texto: 'Ver mis resultados', valor: true }],
    });
  }

  async function faseResultados() {
    const pruebas = estado.registro.filter((r) => r.fase.startsWith('prueba'));
    const bien = pruebas.filter((r) => r.acierto).length;

    const porTipo = ['reflexividad', 'simetria', 'transitividad', 'equivalencia'].map((tipo) => {
      const xs = pruebas.filter((r) => r.tipo === tipo);
      const ok = xs.filter((r) => r.acierto).length;
      return el('tr', {}, el('td', { text: TIPOS[tipo] }), el('td', { text: `${ok} de ${xs.length}` }), el('td', { text: `${Math.round((ok / xs.length) * 100)} %` }));
    });

    // Latencias: último bloque (el que cumplió el criterio) de cada entrenamiento, frente a las derivadas acertadas.
    const ultimos = Object.entries(estado.entrenamientos).flatMap(([fase, info]) =>
      estado.registro.filter((r) => r.fase === fase && r.bloque === info.bloques && r.acierto).map((r) => r.latencia),
    );
    const latEntrenadas = media(ultimos);
    const latDerivadas = media(pruebas.filter((r) => r.acierto && r.tipo !== 'reflexividad').map((r) => r.latencia));

    const bloques = Object.entries(estado.entrenamientos).map(([fase, info]) =>
      el('li', { text: `${nombreFase(fase)}: ${info.bloques} ${info.bloques === 1 ? 'bloque' : 'bloques'}${info.ayuda ? ' (con ayuda)' : ''}` }),
    );

    const eleccion = await tarjeta({
      etiqueta: 'Resultados',
      titulo: 'Tus resultados',
      cuerpo: [
        el('p', { class: 'proto-resumen' }, 'Te enseñamos ', el('strong', { text: '9' }), ' combinaciones. Respondiste a ', el('strong', { text: String(pruebas.length) }), ' que nunca te enseñamos y acertaste ', el('strong', { text: String(bien) }), '.'),
        el('p', {}, 'Antes de empezar apostaste: ', el('em', { text: `"${PREDICCIONES[estado.prediccion] || 'sin respuesta'}"` })),
        el('h3', { text: 'Relaciones nuevas, por tipo' }),
        el('table', { class: 'proto-tabla' }, el('thead', {}, el('tr', {}, el('th', { text: 'Tipo' }), el('th', { text: 'Aciertos' }), el('th', { text: '%' }))), el('tbody', {}, porTipo)),
        el('h3', { text: 'Tiempo de respuesta' }),
        el('p', { text: `Relaciones entrenadas (último bloque): ${seg(latEntrenadas)} de media. Relaciones derivadas acertadas: ${seg(latDerivadas)} de media.` }),
        el('p', { class: 'proto-nota', text: 'Es habitual tardar algo más en las derivadas, sobre todo en las que combinan varios eslabones.' }),
        el('h3', { text: 'Cuánto costó aprender' }),
        el('ul', {}, bloques),
      ],
      botones: [
        { texto: 'Adelanto: la función viaja por la red', valor: 'funcion' },
        { texto: 'Repetir el experimento', valor: 'repetir', clase: 'btn--outline' },
      ],
    });
    if (eleccion === 'repetir') location.reload();
    else await faseFuncion();
  }

  function nombreFase(fase) {
    return { 'entrenamiento-AB': 'Fase 1 (A–B)', 'entrenamiento-BC': 'Fase 2 (B–C)', 'entrenamiento-mixto': 'Bloque mixto', 'entrenamiento-CD': 'Fase 4 (C–D)' }[fase] || fase;
  }

  async function faseFuncion() {
    await tarjeta({
      etiqueta: 'Adelanto · Laboratorio 04',
      titulo: 'Un dato nuevo',
      cuerpo: [el('p', { class: 'proto-funcion' }, crearEstimulo('D1', 'estimulo--grande'), el('span', { text: 'hace perder 10 puntos.' }))],
    });
    const opciones = barajar(['A1', 'A2', 'A3']);
    const elegida = await new Promise((resolver) => {
      const botones = opciones.map((id) => {
        const b = el('button', { type: 'button', class: 'proto-comparacion' }, crearEstimulo(id));
        b.addEventListener('click', () => resolver(id));
        return b;
      });
      pantalla(el('div', { class: 'proto-tarjeta' }, el('p', { class: 'proto-etiqueta', text: 'Adelanto · Laboratorio 04' }), el('h2', { class: 'proto-titulo', text: '¿Cuál de estas figuras preferirías no tocar?' }), el('div', { class: 'proto-comparaciones' }, botones)));
    });
    estado.registro.push({ fase: 'funcion', tipo: 'transformacion', muestra: 'D1', correcta: 'A1', eleccion: elegida, acierto: elegida === 'A1', latencia: 0 });
    guardar();
    const texto =
      elegida === 'A1'
        ? 'Elegiste evitar esta figura. Nunca te dijimos nada de ella: solo que PIM hace perder puntos. Pero está en la misma clase que PIM, y la función de PIM viajó por la red.'
        : 'Elegiste otra figura. Mucha gente, en cambio, evita esta, que nunca se relacionó con perder puntos: solo está en la misma clase que PIM. Cuando eso pasa, la función de PIM viaja por la red.';
    await tarjeta({
      etiqueta: 'Adelanto · Laboratorio 04',
      titulo: 'La función viaja por la red',
      cuerpo: [el('p', { class: 'proto-funcion' }, crearEstimulo('A1', 'estimulo--grande')), texto, 'Esto se llama transformación de funciones, y lo estudiarás a fondo en el laboratorio 04.'],
      botones: [{ texto: 'Repetir el experimento', valor: true, clase: 'btn--outline' }],
    });
    location.reload();
  }

  async function iniciar() {
    await faseInicio();
    await faseEntrenamientoAB();
    await faseEntrenamientoBC();
    await fasePrueba1();
    await faseExpansion();
    await fasePrueba2();
    await faseResultados();
  }

  iniciar();
})();
