// Dibuja la Matrix, los lados A/B y las brújulas en un lienzo, para descargarlos en PNG.
// Se dibuja aparte (no es una captura de la pantalla): así la imagen sale completa y nítida en cualquier equipo.
window.MatrixImagen = (function () {
  'use strict';

  const ANCHO = 1400;
  const ESCALA = 2;
  const C = {
    navy: '#00365f', azul: '#0d53a0', fondo: '#0553a0', hex: '#044c94', celeste: '#178dd0', amarillo: '#fcbf14', naranja: '#f07d22',
    tinta: '#15395f', apagado: '#4c6180', linea: '#cfddee', izq1: '#fff5ec', izq2: '#fdebdb', der1: '#eaf5fc', der2: '#d9edf9', marron: '#8a4510',
  };
  const T = (px) => `600 ${px}px Cocogoose, Poppins, sans-serif`;
  const P = (px, peso = 400) => `${peso} ${px}px Poppins, sans-serif`;

  let logo;
  const listo = (async () => {
    logo = new Image();
    logo.src = '/matrix-leo/logo.png';
    await Promise.all([logo.decode().catch(() => { logo = null; }), document.fonts.load(T(30), 'Aa'), ...[400, 500, 600].map((p) => document.fonts.load(P(20, p), 'Aa1ñ'))]);
  })();

  // ---------- Utilidades ----------
  function lineas(ctx, texto, ancho) {
    const salida = [];
    let linea = '';
    for (let palabra of String(texto).split(/\s+/)) {
      while (ctx.measureText(palabra).width > ancho) { // palabra más larga que el renglón: se parte
        let n = palabra.length;
        while (n > 1 && ctx.measureText(palabra.slice(0, n)).width > ancho) n--;
        if (linea) { salida.push(linea); linea = ''; }
        salida.push(palabra.slice(0, n));
        palabra = palabra.slice(n);
      }
      const prueba = linea ? `${linea} ${palabra}` : palabra;
      if (ctx.measureText(prueba).width > ancho && linea) { salida.push(linea); linea = palabra; } else linea = prueba;
    }
    if (linea) salida.push(linea);
    return salida;
  }
  // Escribe un párrafo desde la y de arriba y devuelve la y siguiente.
  function parrafo(ctx, texto, x, y, { fuente, color, ancho, alto, alinear = 'left' }) {
    ctx.font = fuente;
    ctx.fillStyle = color;
    ctx.textAlign = alinear;
    ctx.textBaseline = 'middle';
    for (const l of lineas(ctx, texto, ancho)) { ctx.fillText(l, x, y + alto / 2); y += alto; }
    return y;
  }
  function caja(ctx, x, y, w, h, r, relleno, borde, grosor = 3) {
    ctx.beginPath();
    ctx.roundRect(x, y, w, h, r);
    if (relleno) { ctx.fillStyle = relleno; ctx.fill(); }
    if (borde) { ctx.strokeStyle = borde; ctx.lineWidth = grosor; ctx.stroke(); }
  }
  function trazo(ctx, puntos, color, grosor) {
    ctx.beginPath();
    puntos.forEach(([x, y], i) => (i ? ctx.lineTo(x, y) : ctx.moveTo(x, y)));
    ctx.strokeStyle = color; ctx.lineWidth = grosor; ctx.lineCap = 'round'; ctx.lineJoin = 'round';
    ctx.stroke();
  }
  function hexagono(ctx, x, y, r, color, redondo) {
    ctx.beginPath();
    for (let i = 0; i < 6; i++) { const a = Math.PI / 6 + (i * Math.PI) / 3; ctx.lineTo(x + Math.cos(a) * r, y + Math.sin(a) * r); }
    ctx.closePath();
    ctx.fillStyle = ctx.strokeStyle = color;
    ctx.fill();
    if (redondo) { ctx.lineJoin = 'round'; ctx.lineWidth = redondo; ctx.stroke(); }
  }
  function pastilla(ctx, texto, x, y, color = C.navy, tinta = '#fff', px = 18) {
    ctx.font = P(px, 600);
    const w = ctx.measureText(texto).width + px * 2;
    caja(ctx, x - w / 2, y - px, w, px * 2, px, color);
    ctx.fillStyle = tinta; ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
    ctx.fillText(texto, x, y + 1);
    return w;
  }
  const ingles = (n) => n.en || n.es;

  // ---------- Encabezado ----------
  function encabezado(ctx, y, o, titulo) {
    const alto = 116;
    ctx.fillStyle = '#fff';
    ctx.fillRect(0, y, ANCHO, alto);
    if (logo) ctx.drawImage(logo, 48, y + 24, 68 * (logo.width / logo.height), 68);
    parrafo(ctx, titulo, ANCHO - 48, y + 24, { fuente: T(34), color: C.navy, ancho: 800, alto: 42, alinear: 'right' });
    const fecha = new Date().toLocaleDateString('en-US', { year: 'numeric', month: 'long', day: 'numeric' });
    parrafo(ctx, o.nombre ? `${o.nombre} · ${fecha}` : fecha, ANCHO - 48, y + 68, { fuente: P(18), color: C.apagado, ancho: 800, alto: 26, alinear: 'right' });
    return alto;
  }

  // ---------- Matrix ----------
  function cuadrante(ctx, id, E, o, x, y, ancho) {
    const izquierda = id === 'acciones' || id === 'obstaculos';
    const q = o.cuadrantes[id];
    y = parrafo(ctx, q.en, x, y, { fuente: T(29), color: C.navy, ancho, alto: 37 });
    if (o.es) y = parrafo(ctx, q.es, x, y + 4, { fuente: P(16), color: izquierda ? C.marron : C.azul, ancho, alto: 23 });
    y += 18;
    for (const n of E.cuad[id]) {
      hexagono(ctx, x + 7, y + 17, 7.5, izquierda ? C.naranja : C.celeste);
      y = parrafo(ctx, ingles(n), x + 26, y, { fuente: P(24, 500), color: C.navy, ancho: ancho - 26, alto: 33 });
      if (o.es && n.en) y = parrafo(ctx, n.es, x + 26, y, { fuente: P(16), color: C.apagado, ancho: ancho - 26, alto: 23 });
      y += 13;
    }
    if (id === 'acciones' && E.cuad.acciones.length) {
      for (const [plazo, texto] of [['corto', 'Does it help in the short term?'], ['largo', 'Does it help in the long term?']]) {
        if (E.ayuda[plazo] === null) continue;
        parrafo(ctx, texto, x, y + 4, { fuente: P(19), color: C.tinta, ancho: 340, alto: 36 });
        pastilla(ctx, E.ayuda[plazo] ? 'Yes' : 'No', x + 366, y + 22, C.navy, '#fff', 16);
        y += 42;
      }
    }
    return y;
  }
  function loop(ctx, x, y, E, o) {
    const r = 92;
    ctx.beginPath(); ctx.arc(x, y, r + 8, 0, Math.PI * 2); ctx.fillStyle = '#fff'; ctx.fill();
    ctx.strokeStyle = C.naranja; ctx.lineWidth = 14; ctx.lineCap = 'round';
    for (const giro of [0, Math.PI]) {
      const desde = giro - Math.PI * 0.9;
      const hasta = giro - Math.PI * 0.2;
      ctx.beginPath(); ctx.arc(x, y, r, desde, hasta); ctx.stroke();
      const px = x + Math.cos(hasta) * r, py = y + Math.sin(hasta) * r, a = hasta + Math.PI / 2 - 0.12;
      trazo(ctx, [[px - Math.cos(a - 0.75) * 32, py - Math.sin(a - 0.75) * 32], [px, py], [px - Math.cos(a + 0.75) * 32, py - Math.sin(a + 0.75) * 32]], C.naranja, 14);
    }
    // Una palabra por renglón; las compuestas se parten en el guion.
    const partes = (E.loop.en || 'The loop').split(/\s+|(?<=-)/).filter(Boolean);
    let px = 27;
    ctx.font = T(px);
    while (px > 14 && Math.max(...partes.map((p) => ctx.measureText(p).width)) > 140) ctx.font = T(--px);
    const alto = px * 1.16;
    const conEs = o.es && E.loop.es;
    let yy = y - (partes.length * alto + (conEs ? 22 : 0)) / 2;
    for (const p of partes) yy = parrafo(ctx, p, x, yy, { fuente: T(px), color: C.navy, ancho: 400, alto, alinear: 'center' });
    if (conEs) parrafo(ctx, E.loop.es, x, yy + 2, { fuente: P(15), color: C.apagado, ancho: 130, alto: 20, alinear: 'center' });
  }
  function matrix(ctx, y0, E, o) {
    const medio = ANCHO / 2;
    const X = { acciones: 56, obstaculos: 56, hacia: medio + 92, importante: medio + 92 };
    const W = (id) => (X[id] === 56 ? medio - 56 - 72 : medio - 92 - 56);
    const aire = E.loop.visible ? 128 : 66; // con loop, el texto se aparta del aro
    const mide = document.createElement('canvas').getContext('2d');
    const alto = (id) => cuadrante(mide, id, E, o, 0, 0, W(id));
    const h1 = Math.max(430, Math.max(alto('acciones'), alto('hacia')) + 50 + aire);
    const h2 = Math.max(430, Math.max(alto('obstaculos'), alto('importante')) + aire + 50);
    const eje = y0 + h1;
    const fin = eje + h2;
    [[0, y0, h1, C.izq1], [medio, y0, h1, C.der1], [0, eje, h2, C.izq2], [medio, eje, h2, C.der2]].forEach(([x, y, h, c]) => { ctx.fillStyle = c; ctx.fillRect(x, y, medio, h); });
    for (const id of Object.keys(X)) cuadrante(ctx, id, E, o, X[id], id === 'acciones' || id === 'hacia' ? y0 + 50 : eje + aire, W(id));
    // Ejes con punta
    const g = 7;
    trazo(ctx, [[22, eje], [ANCHO - 22, eje]], C.navy, g);
    trazo(ctx, [[medio, y0 + 22], [medio, fin - 22]], C.navy, g);
    trazo(ctx, [[38, eje - 16], [22, eje], [38, eje + 16]], C.navy, g);
    trazo(ctx, [[ANCHO - 38, eje - 16], [ANCHO - 22, eje], [ANCHO - 38, eje + 16]], C.navy, g);
    trazo(ctx, [[medio - 16, y0 + 38], [medio, y0 + 22], [medio + 16, y0 + 38]], C.navy, g);
    trazo(ctx, [[medio - 16, fin - 38], [medio, fin - 22], [medio + 16, fin - 38]], C.navy, g);
    pastilla(ctx, 'Away', 108, eje);
    pastilla(ctx, 'Toward', ANCHO - 116, eje);
    if (E.loop.visible) loop(ctx, medio - 186, eje, E, o);
    hexagono(ctx, medio, eje, 44, C.amarillo, 20);
    parrafo(ctx, 'ME', medio, eje - 17, { fuente: T(32), color: C.navy, ancho: 100, alto: 36, alinear: 'center' });
    return h1 + h2;
  }

  // ---------- Lado A / lado B ----------
  function tiempo(ctx, y0, E, o) {
    const puestos = o.periodos.filter(([id]) => typeof E.tiempo[id] === 'number');
    const filas = puestos.length ? puestos : o.periodos;
    const M = 56;
    const alto = 118 + 108 + filas.length * 86 + 50;
    ctx.fillStyle = '#fff';
    ctx.fillRect(0, y0, ANCHO, alto);
    let y = y0 + 34;
    y = parrafo(ctx, 'How much of my time goes to each side?', ANCHO / 2, y, { fuente: T(32), color: C.navy, ancho: 1200, alto: 42, alinear: 'center' });
    if (o.es) parrafo(ctx, '¿Cuánto de mi tiempo está en cada lado?', ANCHO / 2, y, { fuente: P(17), color: C.apagado, ancho: 1200, alto: 26, alinear: 'center' });
    y = y0 + 118;
    caja(ctx, M, y, ANCHO / 2 - M, 88, [20, 0, 0, 20], C.izq2);
    caja(ctx, ANCHO / 2, y, ANCHO / 2 - M, 88, [0, 20, 20, 0], C.der2);
    parrafo(ctx, 'Side A', M + 28, y + 13, { fuente: T(24), color: C.navy, ancho: 300, alto: 32 });
    parrafo(ctx, E.loop.en ? `Moving away and ${E.loop.en.toLowerCase()}` : 'Moving away, stuck in the loop', M + 28, y + 46, { fuente: P(19, 500), color: C.tinta, ancho: 600, alto: 28 });
    parrafo(ctx, 'Side B', ANCHO - M - 28, y + 13, { fuente: T(24), color: C.navy, ancho: 300, alto: 32, alinear: 'right' });
    parrafo(ctx, 'Moving toward what matters', ANCHO - M - 28, y + 46, { fuente: P(19, 500), color: C.tinta, ancho: 600, alto: 28, alinear: 'right' });
    y += 108;
    const bx = 444, bw = ANCHO - M - 110 - bx;
    for (const [id, en, es] of filas) {
      const v = E.tiempo[id];
      const hay = typeof v === 'number';
      parrafo(ctx, en, M, y + (o.es ? 14 : 26), { fuente: P(21, 600), color: C.tinta, ancho: 270, alto: 32 });
      if (o.es) parrafo(ctx, es, M, y + 46, { fuente: P(16), color: C.apagado, ancho: 270, alto: 22 });
      ctx.save();
      ctx.beginPath(); ctx.roundRect(bx, y + 25, bw, 34, 17); ctx.clip();
      ctx.fillStyle = hay ? C.celeste : '#dfe7f1'; ctx.fillRect(bx, y + 25, bw, 34);
      if (hay) {
        ctx.fillStyle = C.naranja; ctx.fillRect(bx, y + 25, (bw * v) / 100, 34);
        if (v > 0 && v < 100) { ctx.fillStyle = '#fff'; ctx.fillRect(bx + (bw * v) / 100 - 2.5, y + 25, 5, 34); }
      }
      ctx.restore();
      parrafo(ctx, hay ? `${v}%` : '–', bx - 18, y + 22, { fuente: P(28, 600), color: '#b04e08', ancho: 120, alto: 40, alinear: 'right' });
      parrafo(ctx, hay ? `${100 - v}%` : '–', bx + bw + 18, y + 22, { fuente: P(28, 600), color: C.azul, ancho: 120, alto: 40 });
      y += 86;
    }
    return alto;
  }

  // ---------- Brújulas ----------
  function dibujoBrujula(ctx, x, y) {
    ctx.beginPath(); ctx.arc(x, y, 58, 0, Math.PI * 2); ctx.fillStyle = '#fff'; ctx.fill();
    ctx.strokeStyle = C.navy; ctx.lineWidth = 9; ctx.stroke();
    for (let i = 0; i < 4; i++) { const a = (i * Math.PI) / 2; trazo(ctx, [[x + Math.cos(a) * 50, y + Math.sin(a) * 50], [x + Math.cos(a) * 42, y + Math.sin(a) * 42]], C.navy, 4); }
    ctx.save();
    ctx.translate(x, y); ctx.rotate(0.42);
    for (const [s, c] of [[-1, C.naranja], [1, C.linea]]) { ctx.beginPath(); ctx.moveTo(0, 40 * s); ctx.lineTo(13, 0); ctx.lineTo(-13, 0); ctx.closePath(); ctx.fillStyle = c; ctx.fill(); }
    ctx.restore();
    ctx.beginPath(); ctx.arc(x, y, 6, 0, Math.PI * 2); ctx.fillStyle = C.navy; ctx.fill();
  }
  function bloque(ctx, n, x, y, ancho, color, px, peso, o) {
    const texto = (c, yy) => {
      yy = parrafo(c, n ? ingles(n) : ' ', x + 20, yy, { fuente: P(px, peso), color: C.navy, ancho: ancho - 40, alto: px * 1.4 });
      return o.es && n?.en ? parrafo(c, n.es, x + 20, yy + 2, { fuente: P(16), color: C.apagado, ancho: ancho - 40, alto: 23 }) : yy;
    };
    const mide = document.createElement('canvas').getContext('2d');
    const fin = texto(mide, y + 14) + 14;
    caja(ctx, x, y, ancho, Math.max(60, fin - y), 16, color);
    if (n) texto(ctx, y + 14);
    return Math.max(y + 60, fin);
  }
  function tarjeta(ctx, b, i, x, y, w, o) {
    y = parrafo(ctx, `Value ${i + 1}`, x + w / 2, y + 76, { fuente: T(25), color: C.navy, ancho: w, alto: 34, alinear: 'center' });
    y = bloque(ctx, b.valor, x + 24, y + 12, w - 48, '#fff1c9', 25, 600, o);
    y = parrafo(ctx, 'Two actions that take me there', x + 24, y + 22, { fuente: P(18, 600), color: C.tinta, ancho: w - 48, alto: 26 });
    if (o.es) y = parrafo(ctx, 'Dos acciones que me llevan ahí', x + 24, y, { fuente: P(15), color: C.apagado, ancho: w - 48, alto: 22 });
    for (const a of b.acciones) y = bloque(ctx, a, x + 24, y + 12, w - 48, C.der1, 21, 500, o);
    return y + 28;
  }
  function brujulas(ctx, y0, E, o) {
    const llenas = E.brujulas.map((b, i) => [b, i]).filter(([b]) => b.valor || b.acciones.some(Boolean));
    const lista = llenas.length ? llenas : E.brujulas.map((b, i) => [b, i]);
    const sep = 28;
    const w = (ANCHO - 112 - sep * 2) / 3;
    const x0 = (ANCHO - lista.length * w - (lista.length - 1) * sep) / 2;
    const mide = document.createElement('canvas').getContext('2d');
    const cabeza = o.es ? 232 : 206;
    const altoT = Math.max(...lista.map(([b, i]) => tarjeta(mide, b, i, 0, 0, w, o)));
    const alto = cabeza + altoT + 56;
    ctx.save();
    ctx.beginPath(); ctx.rect(0, y0, ANCHO, alto); ctx.clip();
    ctx.fillStyle = C.fondo; ctx.fillRect(0, y0, ANCHO, alto);
    for (let fila = 0; fila * 80 < alto + 160; fila++) for (let x = (fila % 2) * 70; x < ANCHO + 140; x += 140) if (fila % 2 === 0) hexagono(ctx, x + 70, y0 + fila * 80 + 80, 58, C.hex, 8);
    ctx.restore();
    let y = parrafo(ctx, 'Setting my north', ANCHO / 2, y0 + 36, { fuente: T(36), color: '#fff', ancho: 1200, alto: 46, alinear: 'center' });
    y = parrafo(ctx, 'Three values to follow, and two small actions for each one.', ANCHO / 2, y, { fuente: P(20), color: '#fff', ancho: 1200, alto: 30, alinear: 'center' });
    if (o.es) parrafo(ctx, 'Tres valores que seguir y dos acciones pequeñas para cada uno.', ANCHO / 2, y, { fuente: P(16), color: '#d5e6f8', ancho: 1200, alto: 26, alinear: 'center' });
    lista.forEach(([b, i], k) => {
      const x = x0 + k * (w + sep);
      caja(ctx, x, y0 + cabeza, w, altoT, 28, '#fff');
      dibujoBrujula(ctx, x + w / 2, y0 + cabeza);
      tarjeta(ctx, b, i, x, y0 + cabeza, w, o);
    });
    return alto;
  }

  // ---------- Imagen completa ----------
  async function dibujar(tipo, E, o) {
    await listo;
    const PARTES = { matrix, tiempo, brujulas };
    let partes = [tipo];
    if (tipo === 'todo') {
      partes = ['matrix'];
      if (Object.keys(E.tiempo).length) partes.push('tiempo');
      if (E.brujulas.some((b) => b.valor || b.acciones.some(Boolean))) partes.push('brujulas');
    }
    const titulo = { matrix: 'My Matrix', tiempo: 'Side A / Side B', brujulas: 'My compasses', todo: 'My Matrix' }[tipo];
    const pintar = (ctx) => {
      let y = encabezado(ctx, 0, o, titulo);
      for (const p of partes) y += PARTES[p](ctx, y, E, o);
      return y;
    };
    const alto = Math.ceil(pintar(document.createElement('canvas').getContext('2d')));
    const lienzo = document.createElement('canvas');
    lienzo.width = ANCHO * ESCALA;
    lienzo.height = alto * ESCALA;
    const ctx = lienzo.getContext('2d');
    ctx.scale(ESCALA, ESCALA);
    pintar(ctx);
    return lienzo;
  }

  return { dibujar };
})();
