// Prototipo funcional del Laboratorio 01 · Equivalencia de estímulos (espacio ITACA).
// Sin diseño definitivo: sirve para probar la lógica y los tiempos del experimento en clase.
// Sigue la estructura del experimento original de Leo (RFT-Web-Leo/Laboratorio/pantalla-1-equivalencia):
//   mostrar las combinaciones → practicarlas → ronda al revés → ronda de la equivalencia,
//   y después la red crece con un grupo más.
// Especificación: docs/itaca/contenido/01-equivalencia.md, página "1 · El experimento".
// Respeta la CSP de la web: sin onclick, sin scripts ni estilos en línea.
// Modo rápido para probarlo: añade ?demo a la dirección (rondas de práctica más cortas).
(() => {
  'use strict';

  const raiz = document.querySelector('[data-lab01]');
  if (!raiz) return;

  const DEMO = new URLSearchParams(location.search).has('demo');
  const REPS = DEMO ? 1 : 2; // veces que aparece cada combinación en una ronda de práctica
  const CLAVE_GUARDADO = 'itaca-lab01-prototipo';
  const SVGNS = 'http://www.w3.org/2000/svg';

  // ---------- Estímulos ----------
  // Grupos A y C: figuras abstractas (provisionales, se reemplazan por las de Claude Design).
  // Grupos B y D: sílabas sin significado.
  // El número indica la clase: A1, B1, C1 y D1 terminan siendo "lo mismo".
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

  const TIPOS = { simetria: 'Al revés (simetría)', transitividad: 'Saltando un grupo (transitividad)', equivalencia: 'Saltando y al revés (equivalencia)' };

  const PREDICCIONES = {
    azar: 'Responderé al azar: no tengo forma de saberlo.',
    algunos: 'Acertaré algunos.',
    casi: 'Acertaré casi todos.',
  };

  // ---------- Estado ----------
  const estado = {
    prediccion: null,
    registro: [], // un objeto por ensayo
    practicas: {}, // fase → rondas que necesitó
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
        JSON.stringify({ fecha: new Date().toISOString(), prediccion: estado.prediccion, practicas: estado.practicas, registro: estado.registro }),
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

  // Tabla de pares: "A1 = B1", una fila por clase.
  function tablaPares(m, c) {
    return el(
      'div',
      { class: 'proto-pares' },
      el('div', { class: 'proto-pares__fila proto-pares__cabecera' }, el('span', { text: `Grupo ${m}` }), el('span'), el('span', { text: `Grupo ${c}` })),
      CLASES.map((k) =>
        el('div', { class: 'proto-pares__fila' }, crearEstimulo(m + k), el('span', { class: 'proto-pares__igual', text: '=' }), crearEstimulo(c + k)),
      ),
    );
  }

  // ---------- Ensayos ----------
  // relaciones: [{ m: 'A', c: 'B', tipo: 'entrenada' }]. Cada relación produce un ensayo por clase y repetición.
  function crearRonda(relaciones, reps = 1) {
    const base = [];
    for (const r of relaciones)
      for (const k of CLASES)
        for (let i = 0; i < reps; i++) base.push({ muestra: r.m + k, correcta: r.c + k, conjunto: r.c, tipo: r.tipo, rel: r.m + '→' + r.c });

    // Orden aleatorio sin repetir la misma muestra dos veces seguidas.
    let orden = barajar(base);
    for (let intento = 0; intento < 300; intento++) {
      if (orden.every((t, i) => i === 0 || t.muestra !== orden[i - 1].muestra)) break;
      orden = barajar(base);
    }
    // Posición de la respuesta correcta repartida entre las tres posiciones.
    const posiciones = barajar(orden.map((_, i) => i % 3));
    return orden.map((t, i) => {
      const comparaciones = barajar(CLASES.map((k) => t.conjunto + k).filter((id) => id !== t.correcta));
      comparaciones.splice(posiciones[i], 0, t.correcta);
      return { ...t, comparaciones };
    });
  }

  function presentarEnsayo(t, opts) {
    return new Promise((resolver) => {
      const progreso = el('p', { class: 'proto-progreso', text: `${opts.titulo} · ${opts.indice + 1} de ${opts.total}` });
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
        resolver({ eleccion: id, latencia, feedback, boton, correcto: botones[t.comparaciones.indexOf(t.correcta)] });
      }

      pantalla(
        el(
          'div',
          { class: 'proto-ensayo' },
          progreso,
          el('div', { class: 'proto-muestra' }, crearEstimulo(t.muestra, 'estimulo--grande')),
          el('p', { class: 'proto-instruccion', text: '¿Cuál es igual a este?' }),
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

  async function ejecutarRonda(ensayos, opts) {
    const resultados = [];
    for (let i = 0; i < ensayos.length; i++) {
      const t = ensayos[i];
      const r = await presentarEnsayo(t, { ...opts, indice: i, total: ensayos.length });
      const acierto = r.eleccion === t.correcta;
      const reg = {
        fase: opts.fase,
        ronda: opts.ronda || 1,
        tipo: t.tipo,
        rel: t.rel,
        muestra: t.muestra,
        correcta: t.correcta,
        eleccion: r.eleccion,
        acierto,
        latencia: Math.round(r.latencia),
      };
      estado.registro.push(reg);
      resultados.push(reg);
      if (opts.feedback) {
        r.feedback.textContent = acierto ? 'Correcto.' : 'No. Era esta.';
        r.feedback.classList.add(acierto ? 'proto-feedback--bien' : 'proto-feedback--mal');
        r.boton.classList.add(acierto ? 'proto-comparacion--bien' : 'proto-comparacion--mal');
        if (!acierto) r.correcto.classList.add('proto-comparacion--correcta');
        await esperar(acierto ? 800 : 1600);
      } else {
        await esperar(150);
      }
      raiz.replaceChildren(); // breve pantalla en blanco entre ensayos
      await esperar(opts.feedback ? 350 : 500);
    }
    guardar();
    return resultados;
  }

  // Mostrar las combinaciones y practicarlas hasta acertar una ronda completa.
  async function mostrarYPracticar({ paso, m, c, intro }) {
    const pasoPractica = paso + 1;
    await tarjeta({
      etiqueta: `Paso ${paso}`,
      titulo: 'Mira estas combinaciones',
      cuerpo: intro,
      extra: tablaPares(m, c),
      botones: [{ texto: 'Ya las vi, a practicar', valor: true }],
    });
    estado.conjuntos = [...new Set([...estado.conjuntos, m, c])];
    let ronda = 0;
    for (;;) {
      ronda++;
      const res = await ejecutarRonda(crearRonda([{ m, c, tipo: 'entrenada' }], REPS), {
        fase: `practica-${m}${c}`,
        titulo: `Paso ${pasoPractica} · Practica ${m} → ${c}`,
        ronda,
        feedback: true,
      });
      const aciertos = res.filter((r) => r.acierto).length;
      if (aciertos === res.length) break;
      await tarjeta({
        etiqueta: `Paso ${pasoPractica}`,
        titulo: `Acertaste ${aciertos} de ${res.length}`,
        cuerpo: ['Repasemos las combinaciones y hagamos otra ronda. Para seguir hay que acertarlas todas.'],
        extra: tablaPares(m, c),
        botones: [{ texto: 'Otra ronda', valor: true }],
      });
    }
    estado.practicas[`${m}→${c}`] = ronda;
    estado.entrenadas.push([m, c]);
  }

  // Ronda de relaciones que nunca se enseñaron: sin retroalimentación durante la ronda; al final se ven los resultados.
  async function rondaNueva({ fase, etiqueta, titulo, cuerpo, relaciones, tituloResultado, textoResultado, crecimiento = false }) {
    await tarjeta({ etiqueta, titulo, cuerpo, botones: [{ texto: 'Empezar la ronda', valor: true }] });
    const res = await ejecutarRonda(crearRonda(relaciones, 1), { fase, titulo: etiqueta, feedback: false });
    const n = estado.conjuntos.length;
    await tarjeta({
      etiqueta,
      titulo: tituloResultado,
      cuerpo: [textoResultado],
      extra: el(
        'div',
        { class: 'proto-red' },
        cifras(n, res),
        listaRespuestas(res),
        el('h3', { text: 'Tu red' }),
        dibujarRed({ animar: true }),
        leyenda(),
        crecimiento && tablaCrecimiento(),
      ),
    });
    return res;
  }

  function listaRespuestas(res) {
    return el(
      'ul',
      { class: 'proto-respuestas' },
      res.map((r) =>
        el(
          'li',
          { class: r.acierto ? 'proto-respuestas__bien' : 'proto-respuestas__mal' },
          crearEstimulo(r.muestra, 'estimulo--chico'),
          el('span', { class: 'proto-pares__igual', text: '=' }),
          crearEstimulo(r.eleccion, 'estimulo--chico'),
          el('span', { class: 'proto-respuestas__marca', text: r.acierto ? '✓' : '✗' }),
          !r.acierto && el('span', { class: 'proto-respuestas__era' }, 'era ', crearEstimulo(r.correcta, 'estimulo--chico')),
        ),
      ),
    );
  }

  // ---------- La red ----------
  const POS_X = { A: 70, B: 210, C: 350, D: 490 };
  const POS_Y = { 1: 80, 2: 235, 3: 390 };
  const R = 26;
  const ORDEN = ['A', 'B', 'C', 'D'];

  // Resultado de las rondas nuevas por dirección: "B1>A1" → true/false.
  function resultadosNuevas() {
    const m = new Map();
    for (const r of estado.registro) if (r.tipo !== 'entrenada' && r.tipo !== 'transformacion') m.set(`${r.muestra}>${r.correcta}`, r.acierto);
    return m;
  }

  function contarRed(n) {
    return { entrenadas: (n - 1) * 3, derivadas: (n - 1) ** 2 * 3 };
  }

  // Dibuja la red. Con `animar`, las líneas nuevas aparecen una a una.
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
    const nuevas = resultadosNuevas();
    const derivadas = [];
    const estilo = (ok) => (ok ? ['red-linea--derivada', 'url(#m-derivada)'] : ['red-linea--fallo', 'url(#m-fallo)']);

    for (const k of CLASES) {
      const y = POS_Y[k];
      const visibles = ORDEN.filter((c) => estado.conjuntos.includes(c));

      for (let i = 0; i < visibles.length; i++)
        for (let j = i + 1; j < visibles.length; j++) {
          const X = visibles[i];
          const Y = visibles[j];
          const x1 = POS_X[X];
          const x2 = POS_X[Y];
          const entrenada = estado.entrenadas.some(([m, c]) => m === X && c === Y);
          const ida = nuevas.get(`${X}${k}>${Y}${k}`);
          const vuelta = nuevas.get(`${Y}${k}>${X}${k}`);

          if (entrenada) {
            capaLineas.append(svg('line', { x1: x1 + R, y1: y - 5, x2: x2 - R - 2, y2: y - 5, class: 'red-linea red-linea--entrenada', 'marker-end': 'url(#m-entrenada)' }));
            if (vuelta !== undefined) {
              const [clase, punta] = estilo(vuelta);
              derivadas.push(svg('line', { x1: x2 - R, y1: y + 6, x2: x1 + R + 2, y2: y + 6, class: `red-linea ${clase}`, 'marker-end': punta }));
            }
            continue;
          }
          // Relaciones que saltan un grupo: curvas. A–C y A–D por arriba, B–D por abajo.
          const dir = X === 'A' ? -1 : 1;
          const altura = Y === 'D' && X === 'A' ? 42 : 26;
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
          g.append(svg('path', { d: FIGURAS[id].d, transform: `translate(${x - 15} ${y - 15}) scale(0.75)`, class: 'red-nodo__figura' }));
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
    if (animar) barajar(derivadas).forEach((d, i) => setTimeout(() => d.classList.remove('red-oculta'), 400 + i * 160));
    return s;
  }

  function leyenda() {
    const item = (clase, texto) => el('li', {}, el('span', { class: `leyenda__muestra ${clase}`, 'aria-hidden': 'true' }), texto);
    return el(
      'ul',
      { class: 'leyenda' },
      item('leyenda__muestra--entrenada', 'Te la enseñamos'),
      item('leyenda__muestra--derivada', 'Nunca te la enseñamos y acertaste'),
      item('leyenda__muestra--fallo', 'Nunca te la enseñamos y no salió'),
    );
  }

  function cifras(n, res) {
    const c = contarRed(n);
    const bien = res.filter((r) => r.acierto).length;
    return el(
      'div',
      { class: 'proto-cifras' },
      el('div', { class: 'proto-cifra proto-cifra--destacada' }, el('strong', { text: `${bien} de ${res.length}` }), el('span', { text: 'acertaste en esta ronda, sin que nadie te las enseñara' })),
      el('div', { class: 'proto-cifra' }, el('strong', { text: String(c.entrenadas) }), el('span', { text: 'combinaciones te enseñamos hasta ahora' })),
      el('div', { class: 'proto-cifra' }, el('strong', { text: String(c.derivadas) }), el('span', { text: 'combinaciones salen de ellas sin enseñarlas' })),
    );
  }

  function tablaCrecimiento() {
    const filas = [3, 4, 5, 10].map((n) => el('tr', {}, el('td', { text: String(n) }), el('td', { text: String(n - 1) }), el('td', { text: String((n - 1) ** 2) })));
    return el(
      'div',
      { class: 'proto-crecimiento' },
      el('h3', { text: 'Cómo crece la red (por cada fila)' }),
      el(
        'table',
        { class: 'proto-tabla' },
        el('thead', {}, el('tr', {}, el('th', { text: 'Grupos' }), el('th', { text: 'Te enseñamos' }), el('th', { text: 'Salen sin enseñar' }))),
        el('tbody', {}, filas),
      ),
      el('p', { text: 'Lo que se enseña crece de uno en uno. Lo que sale sin enseñar crece al cuadrado.' }),
    );
  }

  // ---------- Pasos del experimento ----------
  async function inicio() {
    await tarjeta({
      etiqueta: 'Antes de empezar',
      titulo: 'Un experimento de aprendizaje',
      cuerpo: [
        'Primero te mostraremos qué figuras van juntas. Después practicarás con ellas: verás una arriba y tres abajo, y elegirás la que es igual a la de arriba.',
        'Las combinaciones son arbitrarias: las decidimos nosotros. Puedes responder con el ratón, tocando la pantalla o con las teclas 1, 2 y 3.',
      ],
      botones: [{ texto: 'Empezar', valor: true }],
    });
  }

  async function prediccion() {
    estado.prediccion = await tarjeta({
      etiqueta: 'Paso 3',
      titulo: 'Ahora, al revés',
      cuerpo: [
        el('p', {}, 'Aprendiste que cada figura del grupo A es igual a una sílaba del grupo B. Ahora te mostraremos ', el('strong', { text: 'la sílaba arriba' }), ' y tendrás que elegir la figura.'),
        el('p', {}, 'Esto ', el('strong', { text: 'nunca' }), ' te lo enseñamos, y esta vez no te diremos si aciertas hasta el final. Antes, una apuesta: ¿qué crees que pasará?'),
      ],
      botones: Object.entries(PREDICCIONES).map(([valor, texto]) => ({ texto, valor, clase: 'btn--outline' })),
    });
  }

  async function parte1() {
    await mostrarYPracticar({
      paso: 1,
      m: 'A',
      c: 'B',
      intro: ['Cada figura del grupo A es igual a una sílaba del grupo B. Míralas bien: después te preguntaremos.'],
    });
    await prediccion();
    await rondaNueva({
      fase: 'revés-BA',
      etiqueta: 'Paso 3 · Al revés',
      titulo: 'Ronda al revés',
      cuerpo: ['Verás una sílaba arriba. Elige la figura que es igual a ella.'],
      relaciones: [{ m: 'B', c: 'A', tipo: 'simetria' }],
      tituloResultado: 'Nunca te enseñamos esta dirección',
      textoResultado: 'Te enseñamos de A a B, y respondiste de B a A. Esto se llama simetría.',
    });

    await mostrarYPracticar({
      paso: 4,
      m: 'B',
      c: 'C',
      intro: ['Un grupo nuevo: cada sílaba del grupo B es igual a una figura del grupo C.'],
    });
    await rondaNueva({
      fase: 'revés-CB',
      etiqueta: 'Paso 6 · Al revés',
      titulo: 'Otra ronda al revés',
      cuerpo: ['Ahora verás una figura del grupo C arriba. Elige la sílaba que es igual a ella. Tampoco te diremos si aciertas hasta el final.'],
      relaciones: [{ m: 'C', c: 'B', tipo: 'simetria' }],
      tituloResultado: 'Otra vez al revés, sin enseñarlo',
      textoResultado: 'Te enseñamos de B a C, y respondiste de C a B.',
    });
    await rondaNueva({
      fase: 'equivalencia-AC',
      etiqueta: 'Paso 7 · La ronda de la equivalencia',
      titulo: 'La ronda de la equivalencia',
      cuerpo: [
        el('p', {}, 'Nunca pusimos juntos el grupo A y el grupo C. Ahora verás una figura de uno de esos grupos y tendrás que elegir la del otro. ', el('strong', { text: 'Nadie te enseñó estas combinaciones.' })),
      ],
      relaciones: [
        { m: 'A', c: 'C', tipo: 'transitividad' },
        { m: 'C', c: 'A', tipo: 'equivalencia' },
      ],
      tituloResultado: 'Estas no las necesitaste aprender',
      textoResultado:
        'A y C nunca estuvieron juntos. Pero como A es igual a B, y B es igual a C, respondiste que A es igual a C (transitividad), y también al revés, que C es igual a A (equivalencia). Los tres grupos ya funcionan como uno solo.',
    });
  }

  async function parte2() {
    await tarjeta({
      etiqueta: 'La red crece',
      titulo: '¿Y si agregamos un grupo más?',
      cuerpo: ['Te enseñaremos solo tres combinaciones nuevas. Fíjate en lo que pasa con tu red.'],
      extra: el('div', { class: 'proto-red' }, dibujarRed(), leyenda()),
      botones: [{ texto: 'Seguir', valor: true }],
    });
    await mostrarYPracticar({
      paso: 8,
      m: 'C',
      c: 'D',
      intro: ['El último grupo: cada figura del grupo C es igual a una sílaba del grupo D.'],
    });
    await rondaNueva({
      fase: 'red-D',
      etiqueta: 'Paso 10 · La ronda final',
      titulo: 'La ronda final',
      cuerpo: ['Ahora se mezcla todo con el grupo D, en todas las direcciones. Nada de esto te lo enseñamos. Tampoco te diremos si aciertas hasta el final.'],
      relaciones: [
        { m: 'D', c: 'C', tipo: 'simetria' },
        { m: 'B', c: 'D', tipo: 'transitividad' },
        { m: 'D', c: 'B', tipo: 'equivalencia' },
        { m: 'A', c: 'D', tipo: 'transitividad' },
        { m: 'D', c: 'A', tipo: 'equivalencia' },
      ],
      tituloResultado: 'Tres combinaciones nuevas. Mira cuánto creció la red.',
      textoResultado: 'Con solo tres combinaciones más, el grupo D quedó unido a todos los demás, en todas las direcciones.',
      crecimiento: true,
    });
  }

  async function resultados() {
    const nuevas = estado.registro.filter((r) => r.tipo in TIPOS);
    const bien = nuevas.filter((r) => r.acierto).length;

    const porTipo = Object.keys(TIPOS).map((tipo) => {
      const xs = nuevas.filter((r) => r.tipo === tipo);
      const ok = xs.filter((r) => r.acierto).length;
      return el('tr', {}, el('td', { text: TIPOS[tipo] }), el('td', { text: `${ok} de ${xs.length}` }), el('td', { text: `${Math.round((ok / xs.length) * 100)} %` }));
    });

    // Tiempo de respuesta: última ronda de cada práctica (aciertos) frente a las nuevas acertadas.
    const ultimas = Object.entries(estado.practicas).flatMap(([rel, rondas]) => {
      const fase = 'practica-' + rel.replace('→', '');
      return estado.registro.filter((r) => r.fase === fase && r.ronda === rondas && r.acierto).map((r) => r.latencia);
    });
    const latEnsenadas = media(ultimas);
    const latNuevas = media(nuevas.filter((r) => r.acierto).map((r) => r.latencia));

    const rondas = Object.entries(estado.practicas).map(([rel, n]) => el('li', { text: `${rel}: ${n} ${n === 1 ? 'ronda' : 'rondas'} de práctica` }));

    const eleccion = await tarjeta({
      etiqueta: 'Resultados',
      titulo: 'Tus resultados',
      cuerpo: [
        el('p', { class: 'proto-resumen' }, 'Te enseñamos ', el('strong', { text: '9' }), ' combinaciones. Respondiste a ', el('strong', { text: String(nuevas.length) }), ' que nunca te enseñamos y acertaste ', el('strong', { text: String(bien) }), '.'),
        el('p', {}, 'Antes de la primera ronda al revés apostaste: ', el('em', { text: `"${PREDICCIONES[estado.prediccion] || 'sin respuesta'}"` })),
        el('h3', { text: 'Lo que nunca te enseñamos, por tipo' }),
        el('table', { class: 'proto-tabla' }, el('thead', {}, el('tr', {}, el('th', { text: 'Tipo' }), el('th', { text: 'Aciertos' }), el('th', { text: '%' }))), el('tbody', {}, porTipo)),
        el('h3', { text: 'Tiempo de respuesta' }),
        el('p', { text: `En lo que te enseñamos (última ronda de práctica): ${seg(latEnsenadas)} de media. En lo que nunca te enseñamos y acertaste: ${seg(latNuevas)} de media.` }),
        el('p', { class: 'proto-nota', text: 'Es habitual tardar algo más en lo que nunca se enseñó, sobre todo cuando hay que saltar varios grupos.' }),
        el('h3', { text: 'Cuánto costó aprender' }),
        el('ul', {}, rondas),
      ],
      botones: [
        { texto: 'Adelanto: la función viaja por la red', valor: 'funcion' },
        { texto: 'Repetir el experimento', valor: 'repetir', clase: 'btn--outline' },
      ],
    });
    if (eleccion === 'repetir') location.reload();
    else await adelantoFuncion();
  }

  async function adelantoFuncion() {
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
      pantalla(
        el(
          'div',
          { class: 'proto-tarjeta' },
          el('p', { class: 'proto-etiqueta', text: 'Adelanto · Laboratorio 04' }),
          el('h2', { class: 'proto-titulo', text: '¿Cuál de estas figuras preferirías no tocar?' }),
          el('div', { class: 'proto-comparaciones' }, botones),
        ),
      );
    });
    estado.registro.push({ fase: 'funcion', tipo: 'transformacion', muestra: 'D1', correcta: 'A1', eleccion: elegida, acierto: elegida === 'A1', latencia: 0 });
    guardar();
    const texto =
      elegida === 'A1'
        ? 'Elegiste evitar esta figura. Nunca te dijimos nada de ella: solo que PIM hace perder puntos. Pero es igual a PIM en tu red, y la función de PIM viajó por la red.'
        : 'Elegiste otra figura. Mucha gente, en cambio, evita esta, que nunca se relacionó con perder puntos: solo es igual a PIM en la red. Cuando eso pasa, la función de PIM viaja por la red.';
    await tarjeta({
      etiqueta: 'Adelanto · Laboratorio 04',
      titulo: 'La función viaja por la red',
      cuerpo: [el('p', { class: 'proto-funcion' }, crearEstimulo('A1', 'estimulo--grande')), texto, 'Esto se llama transformación de funciones, y lo estudiarás a fondo en el laboratorio 04.'],
      botones: [{ texto: 'Repetir el experimento', valor: true, clase: 'btn--outline' }],
    });
    location.reload();
  }

  async function iniciar() {
    await inicio();
    await parte1();
    await parte2();
    await resultados();
  }

  iniciar();
})();
