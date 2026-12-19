// App Entreno: "¿qué me toca hoy?" y un plan de 12 semanas que se ajusta solo con lo que anotas.
// Todo se guarda en el celular (localStorage). Sin estilos ni scripts en línea: lo exige la CSP del sitio.
'use strict';
(() => {
  const CLAVE = 'entreno.v1';
  // Versión de la app: súbela (y VERSION en sw.js) cada vez que publiques cambios, y anota las novedades.
  const APP_VERSION = 5;
  const NOVEDADES = {
    2: [
      'Sin días fijos: cada semana son 4 sesiones en orden y avanzas al completarlas. Entrena el día que puedas.',
      'Cada ejercicio tiene su guía con un dibujo animado: toca «Cómo se hace».',
      'Pantalla de bienvenida al abrir la app.',
      'Cuando haya una versión nueva, la app te avisa para actualizar.',
    ],
    3: [
      'Nueva pantalla de inicio: tu semana, tu progreso y lo que te toca, todo a la vista.',
      'Entras a cada sesión desde el inicio, y siempre puedes volver.',
      'Nueva sección «Guías»: todos los ejercicios con su dibujo, para repasarlos cuando quieras.',
    ],
    4: [
      'Reemplazos: si una máquina está ocupada o malograda, toca «Cambiar ejercicio» y elige otro que trabaja lo mismo, con su peso equivalente.',
      'Puedes usar el reemplazo solo esa sesión o dejarlo fijo; cuenta para tu progreso igual que el original.',
      'Niveles de salto (1 a 4): empiezas en el 2. Cuando tus saltos salgan explosivos 2 sesiones seguidas, se desbloquea el siguiente.',
    ],
    5: [
      'Reloj de la sesión: arranca al abrir la 1.ª serie y lo ves arriba mientras entrenas. Al terminar, el resumen muestra a qué hora empezaste, a qué hora acabaste y cuánto duró.',
      'Máquinas de «peso aproximado»: la 1.ª vez que usas una, la app calibra su peso con lo que marcaste. Si no llegabas al peso, la próxima te receta el que sí puedes.',
      'Si la 1.ª serie te sale muy fácil, el peso sube solo si con él te siguen saliendo las reps.',
    ],
  };
  const CONSEJOS = [
    'Que te sobren 2: esfuerzo de verdad, sin llegar al fallo.',
    'Un mal día no cuenta como retroceso. Si se repite, la app ajusta.',
    'Dormir bien también es entrenar.',
    'Primero la técnica; el peso llega solo.',
    'Respeta el descanso entre series: la siguiente te sale mejor.',
    'Anota con honestidad: la app aprende de lo que marcas.',
    'La meta de la semana 12 no es un techo: se mueve contigo.',
    'Antes del primer básico, haz 2 o 3 series ligeras para calentar.',
    'Si algo duele (no es cansancio), para y anótalo.',
    'Constancia le gana a intensidad.',
  ];
  const $app = document.getElementById('app');
  const $toast = document.getElementById('toast');
  let PLAN = null;
  let S = null;
  const EJ = {};
  const ALT = {}; // id de reemplazo -> datos
  const VAR = {}; // id de variante de pliometría -> { v, slot, nivel }
  let PLIO = null;
  let PROGRESO = new Set();
  let MEJORA = 0.01;
  let cache = new Map();
  const ui = { diaId: null, semana: null, previo: null, borrador: null, progresoSel: null, reloj: null, wake: null, audio: null };

  // ---------- Utilidades ----------
  const esc = (s) => String(s ?? '').replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
  const num = (n, d = 1) => {
    if (n == null || Number.isNaN(n)) return '–';
    const f = 10 ** d; const r = Math.round(n * f) / f;
    return (Number.isInteger(r) ? String(r) : r.toFixed(d)).replace('.', ',');
  };
  const z = (n) => String(n).padStart(2, '0');
  const iso = (d) => `${d.getFullYear()}-${z(d.getMonth() + 1)}-${z(d.getDate())}`;
  const parseISO = (s) => { const [y, m, d] = String(s).split('-').map(Number); return new Date(y, m - 1, d); };
  const diaIso = (d) => ((d.getDay() + 6) % 7) + 1;
  const sumarDias = (d, n) => { const x = new Date(d); x.setDate(x.getDate() + n); return x; };
  const DIAS = ['', 'Lunes', 'Martes', 'Miércoles', 'Jueves', 'Viernes', 'Sábado', 'Domingo'];
  const MESES = ['enero', 'febrero', 'marzo', 'abril', 'mayo', 'junio', 'julio', 'agosto', 'septiembre', 'octubre', 'noviembre', 'diciembre'];
  const fechaLarga = (d) => `${DIAS[diaIso(d)]} ${d.getDate()} de ${MESES[d.getMonth()]}`;
  const fechaCorta = (s) => { const d = parseISO(s); return `${z(d.getDate())}/${z(d.getMonth() + 1)}`; };
  const hoy = () => new Date();
  const hoyISO = () => iso(hoy());
  const mediana = (xs) => { const a = [...xs].sort((x, y) => x - y); const m = a.length >> 1; return a.length % 2 ? a[m] : (a[m - 1] + a[m]) / 2; };
  const moda = (xs) => { const c = new Map(); let best = xs[0], k = 0; for (const x of xs) { const v = (c.get(x) || 0) + 1; c.set(x, v); if (v > k) { k = v; best = x; } } return best; };
  const corto = (nombre) => nombre.replace(/\s*\(.*?\)\s*/g, ' ').trim();
  const minus = (s) => s.charAt(0).toLowerCase() + s.slice(1);
  const segundosDe = (txt) => {
    const t = String(txt || '').toLowerCase();
    if (t.startsWith('sin pausa')) return 0;
    const ns = (t.match(/\d+/g) || []).map(Number);
    if (!ns.length) return 90;
    const n = ns[ns.length - 1];
    return t.includes('min') ? n * 60 : n;
  };
  const reloj = (s) => `${Math.floor(s / 60)}:${z(Math.max(0, s) % 60)}`;
  // Reloj de la sesión: 42:10, y desde la hora 1:05:22.
  const cronoTxt = (ms) => { const t = Math.max(0, Math.floor(ms / 1000)); const h = Math.floor(t / 3600); return h ? `${h}:${z(Math.floor(t / 60) % 60)}:${z(t % 60)}` : reloj(t); };
  const horaTxt = (t) => { const d = new Date(t); const h = d.getHours(); return `${h % 12 || 12}:${z(d.getMinutes())} ${h < 12 ? 'a. m.' : 'p. m.'}`; };
  const durTxt = (ms) => { const m = Math.max(1, Math.round(ms / 60000)); return m < 60 ? `${m} min` : `${Math.floor(m / 60)} h ${z(m % 60)} min`; };

  const ICO = {
    cambiar: '<svg class="ico" viewBox="0 0 24 24" aria-hidden="true"><path d="M4 8h13"/><path d="M14 4l4 4-4 4"/><path d="M20 16H7"/><path d="M10 12l-4 4 4 4"/></svg>',
    candado: '<svg class="ico" viewBox="0 0 24 24" aria-hidden="true"><rect x="5" y="11" width="14" height="9" rx="2"/><path d="M8 11V8a4 4 0 0 1 8 0v3"/></svg>',
    nivel: '<svg class="ico" viewBox="0 0 24 24" aria-hidden="true"><path d="M4 20h4v-5H4z"/><path d="M10 20h4V10h-4z"/><path d="M16 20h4V4h-4z"/></svg>',
    atras: '<svg class="ico" viewBox="0 0 24 24" aria-hidden="true"><path d="M15 6l-6 6 6 6"/></svg>',
    sig: '<svg class="ico" viewBox="0 0 24 24" aria-hidden="true"><path d="M9 6l6 6-6 6"/></svg>',
    flecha: '<svg class="ico" viewBox="0 0 24 24" aria-hidden="true"><path d="M5 12h14"/><path d="M13 6l6 6-6 6"/></svg>',
    graf: '<svg class="ico" viewBox="0 0 24 24" aria-hidden="true"><path d="M3 20h18"/><path d="M5 16l5-5 4 3 6-7"/></svg>',
    ajustes: '<svg class="ico" viewBox="0 0 24 24" aria-hidden="true"><path d="M4 7h10"/><path d="M18 7h2"/><circle cx="16" cy="7" r="2"/><path d="M4 17h4"/><path d="M12 17h8"/><circle cx="10" cy="17" r="2"/></svg>',
    check: '<svg class="ico" viewBox="0 0 24 24" aria-hidden="true"><path d="M5 12l5 5 9-10"/></svg>',
    arriba: '<svg class="ico" viewBox="0 0 24 24" aria-hidden="true"><path d="M12 19V5"/><path d="M6 11l6-6 6 6"/></svg>',
    abajo: '<svg class="ico" viewBox="0 0 24 24" aria-hidden="true"><path d="M12 5v14"/><path d="M6 13l6 6 6-6"/></svg>',
    info: '<svg class="ico" viewBox="0 0 24 24" aria-hidden="true"><circle cx="12" cy="12" r="9"/><path d="M12 11v6"/><path d="M12 7.5v.5"/></svg>',
    rayo: '<svg class="ico" viewBox="0 0 24 24" aria-hidden="true"><path d="M13 3L5 14h6l-1 7 8-11h-6l1-7z"/></svg>',
    play: '<svg class="ico" viewBox="0 0 24 24" aria-hidden="true"><circle cx="12" cy="12" r="9"/><path d="M10 8.5v7l5.5-3.5z"/></svg>',
    copiar: '<svg class="ico" viewBox="0 0 24 24" aria-hidden="true"><rect x="8" y="8" width="12" height="12" rx="2"/><path d="M16 8V5a1 1 0 0 0-1-1H5a1 1 0 0 0-1 1v10a1 1 0 0 0 1 1h3"/></svg>',
    crono: '<svg class="ico" viewBox="0 0 24 24" aria-hidden="true"><circle cx="12" cy="13" r="8"/><path d="M12 9v4l2.5 2"/><path d="M10 2h4"/></svg>',
    alerta: '<svg class="ico" viewBox="0 0 24 24" aria-hidden="true"><path d="M12 4l9 16H3z"/><path d="M12 10v4"/><path d="M12 17v.5"/></svg>',
  };

  function toast(msg) {
    $toast.textContent = msg; $toast.hidden = false;
    clearTimeout(toast.t); toast.t = setTimeout(() => { $toast.hidden = true; }, 2800);
  }

  // ---------- Estado guardado ----------
  function nuevoEstado() {
    return {
      v: 1,
      ajustes: { inicio: null, semanaInicio: 2, peso: PLAN.atleta.peso_corporal_kg, modo: 'moderado', avisos: true, escalones: {} },
      registros: [], banderas: {}, cerradas: {}, descanso: null, ajustePendiente: null, creado: new Date().toISOString(),
      versionVista: APP_VERSION, reemplazos: { fijo: {}, ses: {} }, plio: null, inicios: {},
    };
  }
  function cargar() {
    try { S = JSON.parse(localStorage.getItem(CLAVE)); } catch { S = null; }
    if (!S || !S.ajustes) S = nuevoEstado();
    S.registros ||= []; S.banderas ||= {}; S.cerradas ||= {}; S.ajustes.escalones ||= {}; S.inicios ||= {};
    S.reemplazos ||= {}; S.reemplazos.fijo ||= {}; S.reemplazos.ses ||= {};
    if (!S.plio) { const n = PLIO?.nivel_inicial || 2; S.plio = { nivel: n, max: n, pospuesto: null, historial: [] }; }
    if (S.versionVista == null) S.versionVista = S.ajustes.inicio ? 1 : APP_VERSION;
  }
  function guardar() {
    cache = new Map();
    try { localStorage.setItem(CLAVE, JSON.stringify(S)); } catch { toast('No se pudo guardar en el celular. Exporta tus datos.'); }
  }

  // ---------- Plan y calendario ----------
  function indexar() {
    for (const dia of PLAN.dias) for (const ej of dia.ejercicios) EJ[ej.id] = { ej, dia };
    for (const lista of Object.values(PLAN.reemplazos || {})) for (const a of lista) ALT[a.id] = a;
    PLIO = PLAN.pliometria || null;
    for (const nv of PLIO?.niveles || []) for (const [slot, v] of Object.entries(nv.ejercicios || {})) VAR[v.id] = { v, slot, nivel: nv.n };
    PROGRESO = new Set(PLAN.reglas.semanas_que_suman_progreso);
    MEJORA = PLAN.reglas.mejora_semanal_1rm;
  }
  const esRIR = (ej) => ej.progresion === 'doble_progresion_rir';
  const esExplosivo = (ej) => ej.tipo === 'Potencia' || ej.tipo === 'Pliometría';
  const escalon = (ej) => Number(S.ajustes.escalones[ej.id]) || ej.escalon_kg || 2.5;
  const pesoC = () => Number(S.ajustes.peso) || PLAN.atleta.peso_corporal_kg;
  const corporal = (ej) => (ej.peso_corporal ? pesoC() : 0);
  // Cada semana son 4 sesiones en orden; no hay días fijos.
  const sesiones = () => [...PLAN.dias].sort((a, b) => (a.sesion || a.dia_semana_iso) - (b.sesion || b.dia_semana_iso));
  const nSesion = (dia) => sesiones().indexOf(dia) + 1;
  const nombreCorto = (dia) => corto(dia.nombre).replace(' fuerza', '').replace(' y salto', '');
  const esDePierna = (dia) => /pierna|salto/i.test(dia.nombre);
  const claveSes = (w, diaId) => `${w}|${diaId}`;

  // ---------- Motor de progresión ----------
  const avanzar = (est, desde, hasta) => { let e = est; for (let w = desde; w < hasta; w++) if (PROGRESO.has(w)) e *= 1 + MEJORA; return e; };
  const e1rm = (kgTotal, reps, rir) => kgTotal * (1 + (reps + rir) / 30);
  const repsPara = (E, kgTotal, rir) => Math.floor(30 * (E / Math.max(kgTotal, 0.5) - 1) - rir + 1e-9);
  const red = (x) => Math.round(x * 100) / 100;

  function registrosDe(id, excluir) {
    return S.registros
      .filter((r) => r.ejercicio_id === id && !r.ignorar_ajuste && r !== excluir && r.series && r.series.length)
      .sort((a, b) => a.semana - b.semana || a.fecha.localeCompare(b.fecha));
  }
  function piernasCansadas(r) {
    const b = S.banderas[`s${claveSes(r.semana, r.dia_id)}`];
    if (b) return b.piernas === 'Cansadas';
    if (r.dia_id !== 'miercoles') return false;
    const ayer = iso(sumarDias(parseISO(r.fecha), -1));
    return S.banderas[ayer]?.piernas === 'Cansadas';
  }

  // Devuelve las 12 semanas de un ejercicio con lo que corresponde hoy, según el plan y tus registros.
  function calcular(id, excluir = null) {
    const k0 = id + (excluir ? '|x' : '');
    if (!excluir && cache.has(k0)) return cache.get(k0);
    const { ej } = EJ[id]; const plan = ej.semanas;
    if (!esRIR(ej)) {
      const out = { fija: true, cal: {}, semanas: [null, ...plan.map((p) => ({ ...p, ajustado: false }))] };
      if (!excluir) cache.set(k0, out);
      return out;
    }
    const bw = corporal(ej); const paso = escalon(ej); const [rmin, rmax] = ej.rango_reps;
    // Una serie hecha con un reemplazo se convierte a su equivalente del original para estimar tu fuerza.
    // Los reemplazos de «peso aproximado» (cada máquina pesa distinto) se calibran con la 1.ª sesión en que los usas.
    const cal = {};
    const total = (x) => { const a = x.alt && altDe(id, x.alt); return a ? (Number(x.kg) + (a.peso_corporal ? pesoC() : 0)) / (factorAlt(ej, a) * (cal[a.id] || 1)) : Number(x.kg) + bw; };
    const tope = S.ajustes.modo === 'conservador' ? 1 : 2;
    const inicial = ej['1rm_estimado_inicial_kg'] + bw;
    let est = inicial; let estSem = 1; let malos = 0; let n = 0; let desviado = false; let ult = null;
    const hist = [];
    const regs = registrosDe(id, excluir);
    for (const r of regs) {
      const s = r.semana; const fase = plan[s - 1]?.fase;
      const exp = avanzar(est, estSem, s);
      const conRir = r.series.filter((x) => x.rir_real != null && x.reps > 0);
      let nuevo = exp; let retener = false; let bajo = false;
      if (conRir.length) {
        // 1.ª vez con una máquina de peso aproximado: lo que hiciste dice cuánto pesa esa máquina, no cuánta fuerza tienes.
        for (const aId of new Set(conRir.map((x) => x.alt).filter(Boolean))) {
          const a = altDe(id, aId);
          if (!a?.calibrar || cal[aId] != null) continue;
          const o = mediana(conRir.filter((x) => x.alt === aId).map((x) => e1rm(total(x), Number(x.reps), Number(x.rir_real))));
          cal[aId] = Math.min(1.6, Math.max(0.5, o / exp));
        }
        const obs = mediana(conRir.map((x) => e1rm(total(x), Number(x.reps), Number(x.rir_real))));
        const alfa = n < 3 ? 0.35 : 0.5; n++;
        if (obs > exp * 1.03) { nuevo = exp + alfa * (obs - exp); malos = 0; desviado = true; }
        else if (obs < exp * 0.97) {
          if (!piernasCansadas(r)) {
            malos++; desviado = true;
            if (malos >= 2) { nuevo = exp + alfa * (obs - exp); bajo = true; } else retener = true;
          }
        } else malos = 0;
      }
      est = nuevo; estSem = s;
      hist.push({ semana: s, est, fecha: r.fecha });
      const s1 = r.series[0];
      const alLimite = conRir.some((x) => Number(x.rir_real) < 1);
      // «Muy fácil» en la 1.ª serie sube un escalón, salvo que esa serie fuera más liviana que las demás (calentamiento).
      const kgTrab = moda(r.series.map((x) => Number(x.kg)));
      const subir = s1 && s1.rir_real != null && Number(s1.rir_real) >= 4 && Number(s1.kg) >= kgTrab;
      if (alLimite || subir) desviado = true;
      if (fase === 'Carga' || fase === 'Reentrada') {
        // El peso de partida sale solo de series del ejercicio original; con un reemplazo se mantiene el anterior.
        const propias = r.series.filter((x) => !(x.alt && altDe(id, x.alt)));
        if (propias.length) {
          const kg = moda(propias.map((x) => Number(x.kg)));
          const reps = Number((propias.find((x) => Number(x.kg) === kg) || propias[0]).reps);
          ult = { semana: s, kg, reps, retener: retener || alLimite, subir, ok: !retener && !alLimite && !bajo };
        } else {
          const prev = ult || { kg: plan[s - 1].carga, reps: plan[s - 1].reps };
          ult = { semana: s, kg: prev.kg, reps: prev.reps, retener: retener || alLimite, subir, ok: !retener && !alLimite && !bajo };
        }
      }
    }
    const ultSem = regs.length ? regs[regs.length - 1].semana : 0;
    const out = [null];
    if (!desviado) {
      for (const p of plan) out.push({ ...p, ajustado: false });
    } else {
      const ancla = typeof plan[0].carga === 'number' ? plan[0].carga : 0;
      const ajustar = (x, f = Math.round) => Math.max(0, red(ancla + f((x - ancla) / paso + 1e-9) * paso));
      let base = ult ? { kg: ult.kg, reps: ult.reps } : null;
      if (!base) {
        const pc = plan.filter((p) => p.semana <= Math.max(ultSem, 1) && (p.fase === 'Carga' || p.fase === 'Reentrada')).pop() || plan[0];
        base = { kg: pc.carga, reps: pc.reps };
      }
      let primera = true;
      for (const p of plan) {
        const w = p.semana;
        if (w <= ultSem) { out.push({ ...p, ajustado: false }); continue; }
        let kg; let reps; let rir = p.rir;
        if (p.fase === 'Carga' || p.fase === 'Reentrada') {
          const E = avanzar(est, estSem, w); rir = p.rir ?? ej.rir_objetivo;
          const R = (k) => repsPara(E, k + bw, rir);
          const retiene = primera && ult?.retener;
          // Tras una sesión buena no se receta menos de lo que ya hiciste: mismo peso con las mismas reps o más.
          const piso = !!ult?.ok;
          const max = retiene ? base.kg : base.kg + tope * paso;
          const min = piso ? base.kg : Math.max(0, base.kg - paso);
          kg = base.kg;
          while (R(kg) > rmax && kg + paso <= max + 1e-9) kg = red(kg + paso);
          while (R(kg) < rmin && kg - paso >= min - 1e-9) kg = red(kg - paso);
          let empuje = false;
          if (primera && ult?.subir && !retiene && kg < base.kg + paso) {
            // Solo se sube el escalón si con él sigues dentro del rango de reps; si no, se suma una rep.
            if (base.kg + paso <= max + 1e-9 && R(base.kg + paso) >= rmin) kg = red(base.kg + paso);
            else empuje = true;
          }
          reps = Math.max(1, Math.min(rmax, R(kg)));
          if (piso && Math.abs(kg - base.kg) < 1e-9) reps = Math.min(rmax, Math.max(reps, base.reps + (empuje ? 1 : 0)));
          if (retiene) reps = Math.min(reps, base.reps);
          base = { kg, reps }; primera = false;
        } else if (p.fase === 'Descarga') {
          kg = ej.peso_corporal ? Math.max(0, base.kg - 5) : ajustar(base.kg * 0.9);
          reps = base.reps; rir = 4;
        } else {
          const E = avanzar(est, estSem, 12);
          kg = ajustar(E / (1 + (rmin + 2) / 30) - bw, Math.floor);
          reps = Math.max(1, Math.min(rmax, repsPara(E, kg + bw, 2))); rir = 2;
        }
        const ajustado = Math.abs(kg - Number(p.carga)) > 0.01 || reps !== p.reps;
        out.push({ ...p, carga: kg, reps, rir, ajustado, cargaPlan: p.carga, repsPlan: p.reps });
      }
    }
    const res = { semanas: out, est, estSem, hist, inicial, bw, ultSem, desviado, cal };
    if (!excluir) cache.set(k0, res);
    return res;
  }
  const presc = (id, semana) => calcular(id).semanas[Math.min(12, Math.max(1, semana))];
  const semanaMeta = (ej) => (ej.tipo === 'Básico' ? 12 : 11);

  // ---------- Reemplazos ----------
  // Cada reemplazo trabaja lo mismo que el original. Su peso sale de un factor (o de tu propia fuerza en el
  // ejercicio de referencia) y lo que anotes con él se convierte de vuelta al original: cuenta igual.
  const alternativas = (id) => PLAN.reemplazos?.[id] || [];
  // El mismo reemplazo puede servir a dos ejercicios con distinta conversión: se busca en la lista de ese ejercicio.
  const altDe = (id, altId) => alternativas(id).find((a) => a.id === altId) || null;
  const totIni = (e) => e['1rm_estimado_inicial_kg'] + corporal(e);
  function factorAlt(ej, a) {
    const ref = a.ref && EJ[a.ref]?.ej;
    if (ref && ej['1rm_estimado_inicial_kg']) return (totIni(ref) / totIni(ej)) * (a.x || 1);
    return a.factor || 1;
  }
  // Lo que toca con el reemplazo: mismo esfuerzo, peso convertido y reps ajustadas al redondeo.
  // Factor de un reemplazo, ya calibrado con tus datos si es una máquina de peso aproximado.
  // k: el cálculo del ejercicio a usar (por defecto, el actual).
  function factorEf(ej, a, k) {
    const f = factorAlt(ej, a);
    if (!a.calibrar || !esRIR(ej) || !EJ[ej.id]) return f;
    return f * ((k || calcular(ej.id)).cal?.[a.id] || 1);
  }
  const calibrado = (id, a) => !!a?.calibrar && calcular(id).cal?.[a.id] != null;
  function convertir(ej, a, p, k) {
    if (!a) return p;
    const una = (carga, reps) => {
      if (typeof carga !== 'number') return { carga: a.carga ?? carga, reps: a.reps ?? reps };
      if (a.carga != null && a.factor == null && !a.ref) return { carga: a.carga, reps };
      const f = factorEf(ej, a, k); const bwO = corporal(ej); const bwA = a.peso_corporal ? pesoC() : 0;
      const paso = a.escalon_kg || 2.5;
      const meta = ((carga + bwO) * f - bwA) / paso;
      if (!esRIR(ej)) return { carga: Math.max(0, red(Math.round(meta) * paso)), reps };
      // Entre el peso disponible justo por debajo y el de arriba, el que deja las reps más cerca del plan.
      const rir = p.rir ?? ej.rir_objetivo ?? 2;
      const E = (carga + bwO) * (1 + (reps + rir) / 30) * f;
      const repsCon = (kg) => Math.floor(30 * (E / Math.max(kg + bwA, 0.5) - 1) - rir + 1e-9);
      const lo = Math.max(0, red(Math.floor(meta + 1e-9) * paso)); const hi = red(lo + paso);
      const kg = Math.abs(repsCon(hi) - reps) < Math.abs(repsCon(lo) - reps) ? hi : lo;
      return { carga: kg, reps: Math.max(1, Math.min(reps + 4, repsCon(kg))) };
    };
    const ahora = una(p.carga, p.reps);
    const out = { ...p, ...ahora };
    if (p.cargaPlan != null) { const antes = una(p.cargaPlan, p.repsPlan); out.cargaPlan = antes.carga; out.repsPlan = antes.reps; }
    return out;
  }
  const efectivoAlt = (ej, a) => ({ ...ej, nombre: a.nombre, nota: a.nota || null, escalon_kg: a.escalon_kg || 2.5, peso_corporal: !!a.peso_corporal, guia: a.id, base: ej, alt: a });
  const claveEj = (w, diaId, id) => `${w}|${diaId}|${id}`;
  // Qué versión toca en una sesión: lo elegido para esa sesión, lo que ya anotaste en ella o el reemplazo fijo.
  function eleccion(id, w, diaId) {
    const vale = (x) => (x && alternativas(id).some((a) => a.id === x) ? x : null);
    const k = claveEj(w, diaId, id);
    if (k in S.reemplazos.ses) return vale(S.reemplazos.ses[k]);
    const r = S.registros.find((x) => x.ejercicio_id === id && x.semana === w && x.dia_id === diaId);
    if (r?.series.length) return vale(r.series[r.series.length - 1].alt);
    return vale(S.reemplazos.fijo[id]);
  }

  // ---------- Niveles de pliometría ----------
  const esSlotPlio = (id) => !!PLIO?.ejercicios?.includes(id);
  const nivelDe = (n) => PLIO?.niveles.find((x) => x.n === n) || null;
  const variante = (id, n) => nivelDe(n)?.ejercicios?.[id] || null;
  function nivelEn(id, w, diaId) {
    const r = S.registros.find((x) => x.ejercicio_id === id && x.semana === w && x.dia_id === diaId);
    if (r?.series.length) return r.series[r.series.length - 1].nivel ?? PLIO.nivel_inicial;
    return S.plio.nivel;
  }
  // Sesiones de saltos ya hechas, con su nivel y cuántas series salieron explosivas.
  function sesionesPlio() {
    const por = new Map();
    for (const r of S.registros) {
      if (!esSlotPlio(r.ejercicio_id)) continue;
      const k = claveSes(r.semana, r.dia_id);
      const x = por.get(k) || { semana: r.semana, fecha: r.fecha, n: 0, corte: 0, niveles: [] };
      for (const s of r.series) { x.n++; if (s.explosiva === false) x.corte++; x.niveles.push(s.nivel ?? PLIO.nivel_inicial); }
      if (r.fecha > x.fecha) x.fecha = r.fecha;
      por.set(k, x);
    }
    return [...por.values()].map((x) => ({ ...x, nivel: moda(x.niveles) })).sort((a, b) => a.semana - b.semana || a.fecha.localeCompare(b.fecha));
  }
  // ¿Se desbloquea el siguiente nivel? 2 sesiones seguidas en tu nivel con todo explosivo (se perdona 1 serie).
  function estadoPlio() {
    if (!PLIO) return null;
    const { nivel, max } = S.plio;
    const enNivel = sesionesPlio().filter((x) => x.nivel === nivel && x.n >= 4);
    const ult = enNivel.slice(-2);
    let racha = 0;
    if (ult.length && ult[ult.length - 1].corte <= 1) racha = 1;
    if (ult.length === 2 && ult[0].corte + ult[1].corte <= 1) racha = 2;
    const tope = PLIO.niveles.length;
    const ultima = enNivel[enNivel.length - 1];
    return {
      nivel, max, tope, racha, sesiones: enNivel.length,
      puedeSubir: nivel === max && max < tope && racha >= 2 && S.plio.pospuesto !== enNivel.length,
      bajar: !!ultima && nivel > 1 && ultima.corte * 2 > ultima.n && S.plio.pospuestoBajar !== enNivel.length,
    };
  }

  // Cómo se ve un ejercicio en una sesión: el original, su reemplazo o la variante de su nivel de salto.
  function ver(id, w, diaId) {
    const { ej } = EJ[id]; const p = presc(id, w);
    if (esSlotPlio(id)) {
      const n = nivelEn(id, w, diaId); const v = variante(id, n);
      if (v) return { ej: { ...ej, nombre: v.nombre, nota: v.nota, guia: v.id, base: ej }, p: { ...p, reps: v.reps, carga: v.carga }, alt: null, nivel: n };
      return { ej: { ...ej, guia: id, base: ej }, p, alt: null, nivel: n };
    }
    const altId = eleccion(id, w, diaId); const a = altId ? altDe(id, altId) : null;
    if (!a) return { ej: { ...ej, guia: id, base: ej }, p, alt: null, nivel: null };
    return { ej: efectivoAlt(ej, a), p: convertir(ej, a, p), alt: a, nivel: null };
  }
  // Nombre, nota y guía de cualquier ejercicio: original, reemplazo o variante de salto.
  function ficha(id) {
    if (EJ[id]) return { nombre: EJ[id].ej.nombre, nota: EJ[id].ej.nota };
    if (ALT[id]) return { nombre: ALT[id].nombre, nota: ALT[id].nota };
    if (VAR[id]) return { nombre: VAR[id].v.nombre, nota: VAR[id].v.nota };
    return null;
  }

  // ---------- Textos de carga ----------
  function cargaTxt(ej, carga) {
    if (typeof carga !== 'number') return String(carga);
    if (ej.peso_corporal) return carga > 0 ? `tu peso + ${num(carga)} kg` : 'tu peso';
    return `${num(carga)} kg`;
  }
  const dosis = (ej, p) => `${p.series} × ${p.reps} · ${cargaTxt(ej, p.carga)}`;
  const cortaDosis = (ej, p) => (ej.peso_corporal ? `${p.carga > 0 ? '+' + num(p.carga) : '0'} kg × ${p.reps}` : `${num(p.carga)} kg × ${p.reps}`);

  // ---------- Sesión del día ----------
  function bloquesDe(dia) {
    const ejs = [...dia.ejercicios].sort((a, b) => a.orden - b.orden);
    const bloques = [];
    for (let i = 0; i < ejs.length; i++) {
      const e = ejs[i]; const f = ejs[i + 1];
      if (e.superserie && f && f.superserie && e.superserie[0] === f.superserie[0]) { bloques.push([e, f]); i++; } else bloques.push([e]);
    }
    return { ejs, bloques };
  }
  const registroDe = (id, c) => S.registros.find((r) => r.ejercicio_id === id && r.semana === c.semana && r.dia_id === c.dia.id);
  // Estado de una sesión: pendiente, curso (empezada hoy), hecha o saltada.
  // Una sesión empezada otro día y no terminada cuenta como hecha: se avanza a la siguiente.
  function estadoSesion(w, dia) {
    const marca = S.cerradas[claveSes(w, dia.id)];
    if (marca === 'saltada') return 'saltada';
    if (marca) return 'hecha';
    const regs = S.registros.filter((r) => r.semana === w && r.dia_id === dia.id && r.series.length);
    if (!regs.length) return 'pendiente';
    const c = { semana: w, dia };
    if (huecos(c).every((h) => hecho(h, c))) return 'hecha';
    if (regs.every((r) => r.fecha < hoyISO())) return 'hecha';
    return 'curso';
  }
  const cerrada = (e) => e === 'hecha' || e === 'saltada';
  // Cuándo empezaste (al abrir la 1.ª serie) y cuándo terminaste (la última serie anotada).
  function tiempoSes(w, diaId) {
    const horas = S.registros.filter((r) => r.semana === w && r.dia_id === diaId).flatMap((r) => r.series.map((x) => x.hora)).filter(Boolean);
    const marca = S.inicios[claveSes(w, diaId)];
    const ini = Math.min(marca ?? Infinity, horas.length ? Math.min(...horas) : Infinity);
    if (!Number.isFinite(ini)) return null;
    const fin = horas.length ? Math.max(...horas) : null;
    return { ini, fin: fin && fin > ini ? fin : null };
  }
  const crono = (t) => `<span class="crono" role="timer" aria-label="Tiempo de la sesión">${ICO.crono}<span data-desde="${t.ini}">${cronoTxt(Date.now() - t.ini)}</span></span>`;
  const semanaCompleta = (w) => sesiones().every((d) => cerrada(estadoSesion(w, d)));
  // La semana en curso: la primera (desde la de inicio) que aún tiene sesiones sin hacer. 13 = plan terminado.
  function semanaActual() {
    if (!S.ajustes.inicio) return null;
    for (let w = Math.max(1, Number(S.ajustes.semanaInicio) || 1); w <= 12; w++) if (!semanaCompleta(w)) return w;
    return 13;
  }
  function proximaSesion(w) {
    const ds = sesiones();
    return ds.find((d) => estadoSesion(w, d) === 'curso') || ds.find((d) => estadoSesion(w, d) === 'pendiente') || null;
  }
  function ctx() {
    const sa = semanaActual();
    const semana = ui.semana ?? Math.min(12, Math.max(1, sa ?? 1));
    const elegida = ui.diaId ? PLAN.dias.find((d) => d.id === ui.diaId) : null;
    const dia = elegida || proximaSesion(semana) || sesiones()[sesiones().length - 1];
    return { fecha: hoyISO(), semanaActual: sa, semana, dia, elegida: !!elegida };
  }
  function huecos(c) {
    const out = [];
    for (const b of bloquesDe(c.dia).bloques) {
      const ns = b.map((e) => presc(e.id, c.semana).series);
      for (let n = 1; n <= Math.max(...ns); n++) {
        b.forEach((e, i) => { if (n <= ns[i]) out.push({ id: e.id, n, par: b.length > 1, ultimoDelPar: i === b.length - 1 }); });
      }
    }
    return out;
  }
  const hecho = (h, c) => !!registroDe(h.id, c)?.series.some((s) => s.n === h.n);
  const siguiente = (c) => huecos(c).find((h) => !hecho(h, c)) || null;

  // ---------- Navegación ----------
  function ir(hash) { if (location.hash === hash) render(); else location.hash = hash; }
  function ruta() {
    const p = location.hash.replace(/^#\/?/, '').split('/').map(decodeURIComponent);
    return { nombre: p[0] || 'menu', args: p.slice(1) };
  }

  // ---------- Pantalla: primera vez ----------
  function vistaInicio() {
    const sel = ui.inicioSemana ?? Number(S.ajustes.semanaInicio) ?? 2;
    const opcion = (n, t, s) => `<button class="opcion${sel === n ? ' on' : ''}" data-a="inicioSemana" data-n="${n}" aria-pressed="${sel === n}">
        <span class="radio" aria-hidden="true"></span><span class="pila"><b>${t}</b><span class="nota">${s}</span></span></button>`;
    return `
      <span class="etiqueta">Antes de empezar</span>
      <h1 class="titulo">La única pregunta: ¿cuántas te sobraban?</h1>
      <div class="tarjeta pila g8">
        <div class="reps-dibujo" aria-hidden="true">${'<span></span>'.repeat(6)}<span class="reserva"></span><span class="reserva"></span></div>
        <div class="fila entre nota"><b>6 hechas</b><b class="naranja-txt">2 en reserva</b></div>
        <p class="nota">Al terminar cada serie, piensa cuántas más podrías haber hecho <b>con buena técnica</b>. El plan busca que te sobren 2: esfuerzo de verdad, sin llegar al fallo. Al principio cuesta calcularlo; mejora en pocas semanas, y mientras tanto la app no se fía de un solo día.</p>
      </div>
      <h2 class="h2">¿Desde qué semana arrancas?</h2>
      ${opcion(1, 'Semana 1 · Reentrada', 'Un poco más suave (te sobran 3). Si vienes de una pausa.')}
      ${opcion(2, 'Semana 2 · Carga', 'Directo al plan (te sobran 2). Si ya vienes entrenando.')}
      <label class="campo">Peso corporal (kg)<input type="number" inputmode="decimal" step="0.5" id="inicioPeso" value="${esc(S.ajustes.peso)}"></label>
      <div class="aviso">${ICO.info}<span>Sin días fijos: cada semana son <b>4 sesiones en orden</b>. Entrena el día que puedas; cuando completas las 4, pasas a la semana siguiente.</span></div>
      <div class="empuje"></div>
      <button class="boton" data-a="empezar">Empezar</button>`;
  }

  // ---------- Pantalla: inicio (menú principal) ----------
  const minutosSesion = (w, dia) => {
    const c = { semana: w, dia };
    const seg = huecos(c).reduce((t, h) => t + 45 + (h.par && !h.ultimoDelPar ? 0 : segundosDe(EJ[h.id].ej.descanso)), 0);
    return Math.max(15, Math.round(seg / 60 / 5) * 5);
  };
  function vistaMenu() {
    const ahora = hoy(); const h = ahora.getHours();
    const saludo = h < 5 ? 'Buenas noches' : h < 12 ? 'Buenos días' : h < 20 ? 'Buenas tardes' : 'Buenas noches';
    const nombre = PLAN.atleta?.nombre || '';
    const sa = semanaActual(); const w = Math.min(12, Math.max(1, sa || 1));
    const ds = sesiones(); const est = ds.map((d) => estadoSesion(w, d));
    const ini = Math.max(1, Number(S.ajustes.semanaInicio) || 1);
    let hechasTot = 0;
    for (let x = ini; x <= 12; x++) for (const d of ds) if (cerrada(estadoSesion(x, d))) hechasTot++;
    const totalSes = (13 - ini) * 4; const pct = Math.round((100 * hechasTot) / totalSes);
    const fase = PLAN.dias[0].ejercicios[1].semanas[w - 1]?.fase || '';
    const objetivo = fase === 'Descarga' ? 'Semana suave: que te sobren 4' : fase === 'Reentrada' ? 'Que te sobren 3' : fase === 'Prueba' ? 'Semana de prueba de tus básicos' : 'Que te sobren 2';
    const prox = sa > 12 ? null : proximaSesion(w);
    const tira = Array.from({ length: 12 }, (_, i) => {
      const x = i + 1; const f = PLAN.dias[0].ejercicios[1].semanas[i].fase;
      return `<span class="${x === w && sa <= 12 ? 'actual' : sa && x < sa ? 'hecha' : f === 'Descarga' ? 'descarga' : f === 'Prueba' ? 'prueba' : ''}"></span>`;
    }).join('');
    const anillo = `<svg class="anillo" viewBox="0 0 120 120" aria-hidden="true"><circle cx="60" cy="60" r="50" fill="none" stroke="#3A4060" stroke-width="12"/>
      <circle cx="60" cy="60" r="50" fill="none" stroke="#FF6B2C" stroke-width="12" stroke-linecap="round" stroke-dasharray="314.2" stroke-dashoffset="${(314.2 * (1 - pct / 100)).toFixed(1)}" transform="rotate(-90 60 60)"/></svg>`;
    let novedades = '';
    if (S.versionVista < APP_VERSION) {
      const items = Object.entries(NOVEDADES).filter(([v]) => Number(v) > S.versionVista).flatMap(([, xs]) => xs);
      novedades = `<div class="tarjeta lavanda pila g8"><span class="etiqueta">Novedades · versión ${APP_VERSION}</span>
        <ul class="novedades">${items.map((x) => `<li>${esc(x)}</li>`).join('')}</ul>
        <button class="chico" data-a="novedadesOk">Entendido</button></div>`;
    }
    let toca;
    if (!prox) {
      toca = `<div class="tarjeta naranja-t pila g8"><span class="nota-t">Plan terminado</span><b class="titulo">¡12 semanas completas!</b>
        <span class="nota-t">Mira tu progreso y pásale tus datos a Claude para armar el siguiente bloque.</span></div>`;
    } else {
      const e = estadoSesion(w, prox);
      const c = { semana: w, dia: prox };
      const hs = huecos(c); const hechas = hs.filter((x) => hecho(x, c)).length;
      const nombres = bloquesDe(prox).ejs.slice(0, 3).map((x) => corto(x.nombre)).join(' · ');
      toca = `<button class="tarjeta naranja-t pila g8 toca" data-a="abrirSesion" data-id="${esc(prox.id)}">
        <span class="nota-t">${e === 'curso' ? 'Sesión a medias' : 'Te toca'} · sesión ${nSesion(prox)} de 4</span>
        <b class="titulo">${esc(prox.nombre)}</b>
        <span class="nota-t">${prox.ejercicios.length} ejercicios · unos ${minutosSesion(w, prox)} min${e === 'curso' ? ` · ${hechas} de ${hs.length} series` : ''}</span>
        <span class="nota-t chica">${esc(nombres)}…</span>
        <span class="toca-boton">${e === 'curso' ? 'Seguir' : 'Empezar'} ${ICO.flecha}</span></button>`;
    }
    const filas = ds.map((d, i) => {
      const e = est[i];
      const sub = e === 'hecha' ? 'Hecha' : e === 'saltada' ? 'Saltada' : e === 'curso' ? 'En curso' : prox && d.id === prox.id ? 'Te toca' : 'Pendiente';
      return `<button class="item fila-ses ${e}" data-a="abrirSesion" data-id="${esc(d.id)}">
        <span class="num${e === 'hecha' ? ' ok' : e === 'curso' || (prox && d.id === prox.id) ? ' ahora' : ''}">${e === 'hecha' ? ICO.check : i + 1}</span>
        <span class="item-texto"><span class="item-nombre">${esc(d.nombre)}</span><span class="item-dosis">${d.ejercicios.length} ejercicios · ${sub}</span></span>${ICO.sig}</button>`;
    }).join('');
    const consejo = CONSEJOS[(Math.floor(ahora.getTime() / 864e5) + 3) % CONSEJOS.length];
    return `
      <div class="barra"><span class="fecha">${esc(fechaLarga(ahora))}</span><a class="icono" href="#/datos" aria-label="Datos y ajustes">${ICO.ajustes}</a></div>
      <div class="saludo"><img class="logo-salta" src="/entreno/icons/icon-192.png" alt="" width="56" height="56">
        <div class="pila"><span class="etiqueta">${saludo}</span><h1 class="titulo">Bienvenido${nombre ? `, ${esc(nombre)}` : ''}</h1></div></div>
      ${novedades}
      <div class="tarjeta tinta tablero">
        <div class="anillo-caja">${anillo}<div class="anillo-texto"><b>${pct}%</b><span>del plan</span></div></div>
        <div class="pila g8 tablero-texto">
          <span class="nota">${sa > 12 ? 'Plan terminado' : `Semana ${w} de 12 · ${esc(fase)}`}</span>
          <b class="h2">${sa > 12 ? '48 de 48' : `${est.filter(cerrada).length} de 4 sesiones`}</b>
          <span class="nota">${sa > 12 ? '¡Lo lograste!' : esc(objetivo)}</span>
          <div class="tira" aria-hidden="true">${tira}</div>
        </div>
      </div>
      ${toca}
      ${(() => { const e = estadoPlio(); return e && (e.puedeSubir || e.bajar) ? tarjetaSaltos(false) : ''; })()}
      <h2 class="h2">Esta semana</h2>
      <div class="lista">${filas}</div>
      <div class="menu-grid">
        <a class="menu-item" href="#/progreso">${ICO.graf}<b>Progreso</b><span>Tu fuerza y metas</span></a>
        <a class="menu-item" href="#/guias">${ICO.play}<b>Guías</b><span>Cómo se hace cada ejercicio</span></a>
        ${PLIO ? `<a class="menu-item" href="#/niveles">${ICO.nivel}<b>Saltos</b><span>Nivel ${S.plio.nivel}: ${esc(nivelDe(S.plio.nivel)?.nombre || '')}</span></a>` : ''}
        <a class="menu-item" href="#/reemplazos">${ICO.cambiar}<b>Reemplazos</b><span>${(() => { const n = Object.values(S.reemplazos.fijo).filter((x) => ALT[x]).length; return n ? `${n} ${n === 1 ? 'fijo' : 'fijos'}` : 'Si una máquina está ocupada'; })()}</span></a>
        <a class="menu-item" href="#/datos">${ICO.ajustes}<b>Tus datos</b><span>Respaldo y ajustes</span></a>
        <button class="menu-item" data-a="copiar">${ICO.copiar}<b>Para Claude</b><span>Copia tu resumen</span></button>
      </div>
      <p class="consejo">${ICO.rayo}<span>${esc(consejo)}</span></p>`;
  }

  function vistaGuias() {
    const G = window.ENTRENO_GUIAS;
    const grupos = sesiones().map((d) => `<h2 class="h2">${nSesion(d)} · ${esc(d.nombre)}</h2><div class="lista">${bloquesDe(d).ejs.map((ej) => {
      const g = G?.guia(ej.id);
      const extra = esSlotPlio(ej.id)
        ? PLIO.niveles.filter((nv) => variante(ej.id, nv.n)).map((nv) => ({ id: variante(ej.id, nv.n).id, t: `N${nv.n} · ${variante(ej.id, nv.n).nombre}` }))
        : alternativas(ej.id).map((a) => ({ id: a.id, t: a.nombre }));
      return `<a class="item" href="#/guia/${encodeURIComponent(ej.id)}">${g ? `<svg class="figura ficha" data-figura="${esc(g.fig)}" data-quieto="1" aria-hidden="true"></svg>` : ''}
        <span class="item-texto"><span class="item-nombre">${esc(ej.nombre)}${esSlotPlio(ej.id) ? ` <span class="tag">Nivel ${PLIO.nivel_inicial}</span>` : ''}</span><span class="item-dosis">${esc(g ? g.trabaja : '')}</span></span>${ICO.sig}</a>
        ${extra.length ? `<div class="alts"><span class="nota">${esSlotPlio(ej.id) ? 'Otros niveles:' : 'Reemplazos:'}</span>${extra.map((x) => `<a class="tag enlace" href="#/guia/${encodeURIComponent(x.id)}">${esc(x.t)}</a>`).join('')}</div>` : ''}`;
    }).join('')}</div>`).join('');
    return `
      <div class="barra"><a class="volver" href="#/menu">${ICO.atras} Inicio</a></div>
      <h1 class="titulo">Guías</h1>
      <p class="sub">Toca un ejercicio para ver cómo se hace, con su dibujo animado.</p>
      ${grupos}`;
  }

  // ---------- Pantalla: cambiar un ejercicio por su reemplazo ----------
  function vistaCambiar(id, n) {
    if (!EJ[id] || !alternativas(id).length) { ir('#/menu'); return ''; }
    const desdeSesion = n != null && n !== '';
    const c = ctx(); const { ej } = EJ[id];
    const fijo = S.reemplazos.fijo[id] || null;
    const actual = desdeSesion ? eleccion(id, c.semana, c.dia.id) : fijo;
    if (ui.altDe !== id) { ui.altDe = id; ui.altSel = actual || ''; }
    const sel = ui.altSel || null;
    const w = desdeSesion ? c.semana : Math.min(12, Math.max(1, semanaActual() || 1));
    const p = presc(id, w);
    const G = window.ENTRENO_GUIAS;
    const opciones = [null, ...alternativas(id)].map((a) => {
      const e = a ? efectivoAlt(ej, a) : ej; const pa = a ? convertir(ej, a, p) : p;
      const g = G?.guia(a ? a.id : id);
      const marcas = [];
      if ((a?.id || null) === actual) marcas.push(desdeSesion ? 'Ahora' : 'Elegido');
      if (a && a.id === fijo) marcas.push('Fijo');
      if (!a) marcas.push('Original');
      return `<button class="opcion alt-op${(a?.id || null) === sel ? ' on' : ''}" data-a="altSel" data-v="${esc(a?.id || '')}" aria-pressed="${(a?.id || null) === sel}">
          ${g ? `<svg class="figura ficha" data-figura="${esc(g.fig)}" data-quieto="1" aria-hidden="true"></svg>` : ''}
          <span class="pila"><b>${esc(e.nombre)}</b>
            <span class="nota">${esc(a ? a.equipo : 'Lo del plan')} · Semana ${w}: ${esc(dosis(e, pa))}</span>
            <span class="fila envuelve">${marcas.map((m) => `<span class="tag${m === 'Fijo' ? ' fijo' : ''}">${m}</span>`).join('')}${a?.calibrar && !calibrado(id, a) ? '<span class="tag gris">Peso aproximado</span>' : ''}</span></span>
          <span class="radio" aria-hidden="true"></span></button>`;
    }).join('');
    let botones = '';
    const nombreSel = sel ? ALT[sel].nombre : ej.nombre;
    if (desdeSesion) {
      if (sel !== actual) botones += `<button class="boton" data-a="altAplicar" data-modo="ses" data-id="${esc(id)}" data-n="${esc(n)}">Solo en esta sesión</button>`;
      if (sel !== fijo) botones += `<button class="boton ${sel !== actual ? 'blanco' : ''}" data-a="altAplicar" data-modo="fijo" data-id="${esc(id)}" data-n="${esc(n)}">${sel ? 'Desde ahora, siempre' : 'Volver al original siempre'}</button>`;
      if (!botones) botones = `<a class="boton tinta" href="#/serie/${encodeURIComponent(id)}/${esc(n)}">Seguir con ${esc(corto(nombreSel))}</a>`;
    } else if (sel !== fijo) {
      botones = `<button class="boton" data-a="altAplicar" data-modo="fijo" data-id="${esc(id)}">${sel ? `Dejar fijo: ${esc(corto(nombreSel))}` : 'Volver al original siempre'}</button>`;
    }
    const volver = desdeSesion ? `#/serie/${encodeURIComponent(id)}/${esc(n)}` : '#/reemplazos';
    return `
      <div class="barra"><a class="volver" href="${volver}">${ICO.atras} ${desdeSesion ? 'Serie' : 'Reemplazos'}</a><span class="etiqueta">Cambiar ejercicio</span></div>
      <div class="pila"><span class="etiqueta">${esc(EJ[id].dia.nombre)}</span><h1 class="titulo titulo-ej">${esc(ej.nombre)}</h1></div>
      <p class="sub">Todos trabajan la misma parte del músculo. El peso es el equivalente al tuyo; lo que anotes con el reemplazo cuenta igual para tu progreso.</p>
      <div class="lista">${opciones}</div>
      ${sel && sel !== actual && G?.guia(sel) ? `<a class="como" href="#/guia/${encodeURIComponent(sel)}">${ICO.play}<span>Cómo se hace: ${esc(corto(nombreSel))}</span></a>` : ''}
      <div class="empuje"></div>
      ${botones}`;
  }

  // ---------- Pantalla: reemplazos fijos ----------
  function vistaReemplazos() {
    const grupos = sesiones().map((d) => {
      const filas = bloquesDe(d).ejs.filter((e) => alternativas(e.id).length).map((e) => {
        const f = ALT[S.reemplazos.fijo[e.id]];
        return `<a class="item" href="#/cambiar/${encodeURIComponent(e.id)}"><span class="item-texto"><span class="item-nombre">${esc(f ? f.nombre : e.nombre)}</span>
          <span class="item-dosis">${f ? `Fijo en lugar de ${esc(minus(corto(e.nombre)))}` : `${alternativas(e.id).length} ${alternativas(e.id).length === 1 ? 'reemplazo posible' : 'reemplazos posibles'}`}</span></span>
          ${f ? '<span class="tag fijo">Fijo</span>' : ''}${ICO.sig}</a>`;
      }).join('');
      return filas ? `<h2 class="h2">${nSesion(d)} · ${esc(d.nombre)}</h2><div class="lista">${filas}</div>` : '';
    }).join('');
    const n = Object.keys(S.reemplazos.fijo).filter((k) => ALT[S.reemplazos.fijo[k]]).length;
    return `
      <div class="barra"><a class="volver" href="#/menu">${ICO.atras} Inicio</a></div>
      <h1 class="titulo">Reemplazos</h1>
      <p class="sub">Si una máquina está ocupada o malograda, cambia el ejercicio desde la serie («Cambiar ejercicio»). Aquí puedes dejar un reemplazo fijo para todas las sesiones.</p>
      ${n ? `<div class="aviso">${ICO.info}<span>Tienes ${n} ${n === 1 ? 'reemplazo fijo' : 'reemplazos fijos'}.</span></div>` : ''}
      ${grupos}
      <p class="nota">Los saltos no se reemplazan: suben o bajan por niveles. <a href="#/niveles">Ver niveles de salto</a>.</p>`;
  }

  // ---------- Niveles de pliometría ----------
  function tarjetaSaltos(conEnlace) {
    const e = estadoPlio(); if (!e) return '';
    const nv = nivelDe(e.nivel);
    if (e.puedeSubir) {
      const sig = nivelDe(e.nivel + 1);
      return `<div class="tarjeta naranja-t pila g8"><span class="nota-t">${ICO.nivel} Saltos</span><b class="h2">¡Desbloqueaste el nivel ${sig.n}: ${esc(sig.nombre)}!</b>
        <span class="nota-t">Tus últimas 2 sesiones de saltos fueron explosivas de principio a fin. ${esc(sig.resumen)}</span>
        <div class="botones2"><button class="chico" data-a="nivelSubir">Subir al nivel ${sig.n}</button><button class="chico claro" data-a="nivelPosponer">Ahora no</button></div>
        <a class="nota-t enlace" href="#/niveles">Ver qué cambia</a></div>`;
    }
    if (e.bajar) {
      return `<div class="tarjeta durazno pila g8"><b>Saltos: ¿bajamos un nivel?</b>
        <span class="nota">En tu última sesión cortaste más de la mitad de las series de saltos. Puede ser un mal día; si se repite, conviene bajar al nivel ${e.nivel - 1} un tiempo.</span>
        <div class="botones2"><button class="chico" data-a="nivelBajar">Bajar al nivel ${e.nivel - 1}</button><button class="chico" data-a="nivelSeguir">Sigo en el ${e.nivel}</button></div></div>`;
    }
    if (!conEnlace) {
      return e.max < e.tope && e.nivel === e.max ? `<div class="tarjeta lavanda pila g8"><b>Saltos · nivel ${e.nivel}</b><span class="nota">Racha explosiva: ${e.racha} de 2 sesiones para desbloquear el nivel ${e.nivel + 1}.</span></div>` : '';
    }
    return `<a class="tarjeta lavanda fila g12 saltos-t" href="#/niveles"><span class="nivel-n">${e.nivel}</span>
      <span class="pila"><b>Saltos · nivel ${e.nivel}: ${esc(nv?.nombre || '')}</b><span class="nota">${e.nivel === e.max && e.max < e.tope ? `Racha explosiva: ${e.racha} de 2 para el nivel ${e.nivel + 1}` : e.nivel < e.max ? `Tienes hasta el nivel ${e.max} desbloqueado` : 'Nivel máximo'}</span></span>${ICO.sig}</a>`;
  }
  function vistaNiveles() {
    const e = estadoPlio();
    if (!e) { ir('#/menu'); return ''; }
    const sab = EJ[PLIO.ejercicios[0]].dia;
    const w = Math.min(12, Math.max(1, semanaActual() || 1));
    const G = window.ENTRENO_GUIAS;
    const tarjetas = PLIO.niveles.map((nv) => {
      const abierto = nv.n <= e.max; const actual = nv.n === e.nivel;
      const ejs = PLIO.ejercicios.map((id) => {
        const v = variante(id, nv.n); const base = EJ[id].ej; const p = presc(id, w);
        const nombre = v ? v.nombre : base.nombre; const gid = v ? v.id : id;
        const reps = v ? v.reps : p.reps; const carga = v ? v.carga : p.carga;
        const g = G?.guia(gid);
        return `<a class="nivel-ej" href="#/guia/${encodeURIComponent(gid)}">${g ? `<svg class="figura ficha" data-figura="${esc(g.fig)}" data-quieto="1" aria-hidden="true"></svg>` : ''}
          <span class="pila"><b>${esc(nombre)}</b><span class="nota">${p.series} × ${reps} · ${esc(carga)}</span></span></a>`;
      }).join('');
      const pie = actual ? '<span class="tag fijo">Tu nivel</span>'
        : abierto ? `<button class="chico" data-a="nivelUsar" data-n="${nv.n}">Usar el nivel ${nv.n}</button>`
        : `<span class="nota">${ICO.candado} Se abre con 2 sesiones explosivas seguidas en el nivel ${nv.n - 1}.</span>`;
      return `<div class="tarjeta pila g8 nivel${actual ? ' actual' : ''}${abierto ? '' : ' cerrado'}">
        <div class="fila g12"><span class="nivel-n">${abierto ? nv.n : ICO.candado}</span><div class="pila"><b class="h2">Nivel ${nv.n} · ${esc(nv.nombre)}</b><span class="nota">${esc(nv.resumen)}</span></div></div>
        ${abierto || nv.n === e.max + 1 ? `<div class="pila g8">${ejs}</div>` : ''}${pie}</div>`;
    }).join('');
    return `
      <div class="barra"><a class="volver" href="#/menu">${ICO.atras} Inicio</a></div>
      <h1 class="titulo">Niveles de salto</h1>
      <p class="sub">Los 3 ejercicios de pliometría de «${esc(sab.nombre)}» cambian según tu nivel. Todo se hace con cajón, vallas y poco espacio para correr.</p>
      ${tarjetaSaltos(false)}
      <div class="aviso">${ICO.rayo}<span><b>Cómo se sube:</b> en cada serie de saltos marca si salió explosiva hasta el final. Con 2 sesiones seguidas así (se perdona 1 serie), se abre el nivel siguiente. Puedes bajar cuando quieras.</span></div>
      ${tarjetas}`;
  }

  // ---------- Pantalla: una sesión ----------
  function vistaHoy() {
    const c = ctx();
    const ds = sesiones();
    const estados = ds.map((d) => estadoSesion(c.semana, d));
    const chips = ds.map((d, i) => {
      const e = estados[i];
      const sub = e === 'hecha' ? 'Hecha' : e === 'saltada' ? 'Saltada' : e === 'curso' ? 'En curso' : 'Pendiente';
      return `<button class="ses ${e}${d.id === c.dia.id ? ' sel' : ''}" data-a="sesion" data-id="${esc(d.id)}" aria-pressed="${d.id === c.dia.id}">
          <span class="ses-n">${e === 'hecha' ? ICO.check : i + 1}</span><span class="ses-nombre">${esc(nombreCorto(d))}</span><small>${sub}</small></button>`;
    }).join('');
    const fase = PLAN.dias[0].ejercicios[1].semanas[c.semana - 1]?.fase || '';
    const objetivo = fase === 'Descarga' ? 'Suave: que te sobren 4' : fase === 'Reentrada' ? 'Que te sobren 3' : 'Que te sobren 2';
    const tira = Array.from({ length: 12 }, (_, i) => {
      const w = i + 1; const f = PLAN.dias[0].ejercicios[1].semanas[i].fase;
      const cl = w === c.semana ? 'actual' : c.semanaActual && w < c.semanaActual ? 'hecha' : f === 'Descarga' ? 'descarga' : f === 'Prueba' ? 'prueba' : '';
      return `<span class="${cl}"></span>`;
    }).join('');
    const enCurso = c.semanaActual >= 1 && c.semanaActual <= 12;
    let avisos = '';
    if (c.semanaActual > 12) avisos += `<div class="aviso">${ICO.info}<span>¡Terminaste las 12 semanas! Mira tu progreso y pásale tus datos a Claude para armar el siguiente bloque.</span></div>`;
    else if (c.semana !== c.semanaActual) avisos += `<div class="aviso">${ICO.info}<span>Estás mirando la semana ${c.semana}; tu semana en curso es la ${c.semanaActual}. Lo que anotes aquí se guarda en la semana ${c.semana}.</span></div>`;
    const cab = `
      <div class="barra">
        <a class="volver" href="#/menu">${ICO.atras} Inicio</a>
        <div class="fila"><a class="icono" href="#/progreso" aria-label="Progreso">${ICO.graf}</a><a class="icono" href="#/datos" aria-label="Datos y ajustes">${ICO.ajustes}</a></div>
      </div>`;
    const semanaCtl = `
      <div class="fila envuelve">
        <button class="pastilla tinta" data-a="semana" data-d="-1" aria-label="Semana anterior">‹</button>
        <span class="pastilla tinta">Semana ${c.semana} de 12</span>
        <button class="pastilla tinta" data-a="semana" data-d="1" aria-label="Semana siguiente">›</button>
        <span class="pastilla">${esc(fase)}</span>
        <span class="pastilla durazno">${objetivo}</span>
      </div>
      <div class="pila"><div class="tira" aria-hidden="true">${tira}</div><span class="nota">Semanas 4 y 8: descarga · Semana 12: prueba${enCurso && c.semanaActual !== c.semana ? ` · <button class="pastilla lavanda" data-a="semanaHoy">Volver a la semana ${c.semanaActual}</button>` : ''}</span></div>
      <div class="sesiones" role="group" aria-label="Sesiones de la semana ${c.semana}">${chips}</div>`;

    const estado = estadoSesion(c.semana, c.dia);
    const proxima = proximaSesion(c.semana);
    const hs = huecos(c);
    const hechos = hs.filter((h) => hecho(h, c));
    const sig = hs.find((h) => !hecho(h, c));
    const { ejs } = bloquesDe(c.dia);
    const items = ejs.map((ej, i) => {
      const v = ver(ej.id, c.semana, c.dia.id); const p = v.p;
      const r = registroDe(ej.id, c);
      const nHechas = r ? r.series.length : 0;
      const listo = nHechas >= p.series;
      const ahoraEs = sig && sig.id === ej.id;
      const nDest = listo ? p.series : nHechas + 1;
      let marca = '';
      if (p.ajustado) {
        const sube = Number(p.carga) > Number(p.cargaPlan) || (Number(p.carga) === Number(p.cargaPlan) && p.reps > p.repsPlan);
        marca = `<span class="marca ${sube ? 'sube' : 'baja'}">${sube ? 'Subió' : 'Bajó'} por tus registros · antes ${esc(cortaDosis(v.ej, { carga: p.cargaPlan, reps: p.repsPlan }))}</span>`;
      }
      if (v.alt) marca += `<span class="marca alt">${ICO.cambiar}En lugar de ${esc(minus(corto(ej.nombre)))}${S.reemplazos.fijo[ej.id] === v.alt.id ? ' · fijo' : ''}</span>`;
      const par = ej.superserie ? `<span class="etiqueta-par">Superserie ${esc(ej.superserie)}</span>` : v.nivel ? `<span class="etiqueta-par nivel">Nivel ${v.nivel}</span>` : '';
      const numero = listo ? `<span class="num ok" aria-label="Hecho">${ICO.check}</span>` : `<span class="num${ahoraEs && hechos.length ? ' ahora' : ej.tipo === 'Básico' ? ' basico' : ''}">${i + 1}</span>`;
      const progreso = nHechas && !listo ? ` · ${nHechas}/${p.series} series` : '';
      return `<a class="item${listo ? ' hecho' : ''}${ahoraEs && hechos.length ? ' ahora' : ''}" href="#/serie/${encodeURIComponent(ej.id)}/${nDest}">
          ${numero}
          <span class="item-texto"><span class="item-nombre">${esc(v.ej.nombre)}</span><span class="item-dosis">${esc(dosis(v.ej, p))}${progreso}</span>${marca}</span>
          ${par}
        </a>`;
    }).join('');
    const avance = hechos.length
      ? `<div class="pila"><div class="fila entre nota"><b>${hechos.length} de ${hs.length} series</b><span>${ejs.filter((e) => (registroDe(e.id, c)?.series.length || 0) >= presc(e.id, c.semana).series).length} de ${ejs.length} ejercicios</span></div>
         <div class="avance" data-cols="${hs.length}" aria-hidden="true">${hs.map((h) => `<span class="${hecho(h, c) ? 'ok' : sig && h === sig ? 'ahora' : ''}"></span>`).join('')}</div></div>`
      : '';
    const bandera = S.banderas[`s${claveSes(c.semana, c.dia.id)}`]?.piernas;
    const btnP = (t) => `<button class="chico${bandera === t ? ' on' : ''}" data-a="piernas" data-v="${t}" aria-pressed="${bandera === t}">${t}</button>`;
    const basquet = esDePierna(c.dia) && !cerrada(estado)
      ? `<div class="tarjeta durazno pila g8"><b>¿Vienes de jugar básquet?</b><span class="nota">Cuéntale a la app cómo llegan tus piernas. Si llegas cansado, no tomará un día pesado como retroceso.</span><div class="botones3">${btnP('Frescas')}${btnP('Normal')}${btnP('Cansadas')}</div></div>`
      : '';
    let etiqueta;
    if (estado === 'hecha') etiqueta = `Sesión ${nSesion(c.dia)} de 4 · ya la hiciste`;
    else if (estado === 'saltada') etiqueta = `Sesión ${nSesion(c.dia)} de 4 · la saltaste`;
    else if (proxima && proxima.id === c.dia.id) etiqueta = `Te toca · sesión ${nSesion(c.dia)} de 4`;
    else etiqueta = `Sesión ${nSesion(c.dia)} de 4 · fuera de orden`;
    let cta;
    if (estado === 'saltada') cta = `<button class="boton" data-a="noSaltar" data-id="${esc(c.dia.id)}">Ya no saltarla</button>`;
    else if (sig && estado !== 'hecha') cta = `<a class="boton" href="#/serie/${encodeURIComponent(sig.id)}/${sig.n}">${hechos.length ? `Seguir: ${esc(corto(ver(sig.id, c.semana, c.dia.id).ej.nombre))}` : 'Empezar'} ${ICO.flecha}</a>`;
    else cta = `<a class="boton tinta" href="#/resumen">Ver el resumen</a>`;
    let extra = '';
    if (estado === 'hecha' && proxima) extra = `<button class="boton blanco" data-a="sesion" data-id="${esc(proxima.id)}">Ir a la próxima: ${esc(proxima.nombre)}</button>`;
    else if (estado === 'curso') extra = `<button class="boton blanco" data-a="terminarSesion" data-id="${esc(c.dia.id)}">Terminar la sesión aquí</button>`;
    else if (estado === 'pendiente') extra = `<button class="boton blanco" data-a="saltar" data-id="${esc(c.dia.id)}">Saltar esta sesión</button>`;
    const saltos = PLIO && c.dia.ejercicios.some((e) => esSlotPlio(e.id)) && !cerrada(estado) ? tarjetaSaltos(true) : '';
    return `${cab}
      ${avisos}
      <div class="pila"><span class="etiqueta">${etiqueta}</span><h1 class="titulo">${esc(c.dia.nombre)}</h1>${(() => {
        const t = tiempoSes(c.semana, c.dia.id); if (!t) return '';
        if (estado === 'curso') return `<span class="nota">Empezaste ${horaTxt(t.ini)} · llevas ${crono(t)}</span>`;
        return t.fin ? `<span class="nota">${ICO.crono} De ${horaTxt(t.ini)} a ${horaTxt(t.fin)} · ${durTxt(t.fin - t.ini)}</span>` : '';
      })()}</div>
      ${semanaCtl}${basquet}${saltos}${avance}
      <div class="lista">${items}</div>
      <div class="empuje"></div>${cta}${extra}`;
  }

  // ---------- Pantalla: registrar una serie ----------
  const SENS = {
    mf: { t: 'Muy fácil', s: 'Me quedaban 4 o más', rir: 4, p: 4, msg: 'Anotado: te sobraban 4 o más. Si se repite, la app te sube el peso.' },
    b: { t: 'Bien', s: 'Me quedaban 3', rir: 3, p: 3, msg: 'Anotado: te sobraban 3. Un poco por encima del plan; la app lo tiene en cuenta.' },
    j: { t: 'Justo', s: 'Me quedaban 2 · lo ideal', rir: 2, p: 2, msg: 'Perfecto: te sobraban 2. Justo lo que pide el plan.' },
    l: { t: 'Al límite', s: 'Me quedaban 0 o 1', rir: 0.5, p: 0, msg: 'Anotado: casi al fallo. La próxima vez se mantiene el peso; si se repite, baja.' },
  };
  const EXPL = {
    ok: { t: 'Explosiva hasta el final', s: 'Todas rápidas y altas' },
    corte: { t: 'Corté antes', s: 'Bajó la altura o la velocidad' },
  };

  function borrador(id, n, c) {
    const v = ver(id, c.semana, c.dia.id);
    const k = `${c.fecha}|${c.dia.id}|${id}|${n}|${c.semana}|${v.alt?.id || ''}|${v.nivel || ''}`;
    if (ui.borrador && ui.borrador.k === k) return ui.borrador;
    const { ej } = EJ[id]; const p = v.p;
    const r = registroDe(id, c);
    const misma = (s) => (s.alt || null) === (v.alt?.id || null);
    const previa = r?.series.find((s) => s.n === n && misma(s)) || r?.series.filter((s) => s.n < n && misma(s)).pop();
    const ya = r?.series.find((s) => s.n === n);
    ui.borrador = {
      k, kg: previa && previa.kg != null ? Number(previa.kg) : (typeof p.carga === 'number' ? p.carga : null),
      reps: previa ? Number(previa.reps) : p.reps, sens: ya?.sensacion ?? null,
    };
    if (!esRIR(ej) && !esExplosivo(ej)) ui.borrador.sens = 'hecho';
    return ui.borrador;
  }

  function vistaSerie(id, n) {
    const c = ctx();
    if (!EJ[id]) return vistaHoy();
    if (EJ[id].dia.id !== c.dia.id) ui.diaId = EJ[id].dia.id;
    const c2 = ctx(); const v = ver(id, c2.semana, c2.dia.id); const ej = v.ej; const p = v.p;
    n = Math.max(1, Math.min(p.series, Number(n) || 1));
    const kS = claveSes(c2.semana, c2.dia.id); const enMarcha = !cerrada(estadoSesion(c2.semana, c2.dia));
    if (enMarcha && !S.inicios[kS]) { S.inicios[kS] = Date.now(); guardar(); }
    const tS = enMarcha ? tiempoSes(c2.semana, c2.dia.id) : null;
    const b = borrador(id, n, c2);
    const r = registroDe(id, c2);
    const hs = huecos(c2); const h = hs.find((x) => x.id === id && x.n === n);
    const puntos = Array.from({ length: p.series }, (_, i) => `<span class="${r?.series.some((s) => s.n === i + 1) ? 'ok' : i + 1 === n ? 'ahora' : ''}"></span>`).join('');
    const paso = v.alt ? v.alt.escalon_kg || 2.5 : esRIR(ej) ? escalon(ej) : (ej.escalon_kg || 2.5);
    let medidas = '';
    if (b.kg != null) {
      const valor = ej.peso_corporal ? (b.kg > 0 ? `+ ${num(b.kg)} kg<small>además de tu peso · total ${num(b.kg + corporal(ej))} kg</small>` : `Sin lastre<small>solo tu peso</small>`) : `${num(b.kg)} kg`;
      medidas += `<div class="medida${ej.peso_corporal ? ' ancha' : ''}"><span class="medida-nombre">${ej.peso_corporal ? 'Lastre colgado' : 'Peso'}</span>
        <div class="medida-fila"><button class="mas-menos" data-a="kg" data-d="-${paso}" aria-label="Bajar ${num(paso)} kg">−</button><span class="medida-valor">${valor}</span><button class="mas-menos" data-a="kg" data-d="${paso}" aria-label="Subir ${num(paso)} kg">+</button></div></div>`;
    } else {
      medidas += `<div class="medida"><span class="medida-nombre">Carga</span><span class="medida-valor h2">${esc(p.carga)}</span></div>`;
    }
    medidas += `<div class="medida"><span class="medida-nombre">${esExplosivo(ej) ? 'Hechas' : 'Reps hechas'}</span>
      <div class="medida-fila"><button class="mas-menos" data-a="reps" data-d="-1" aria-label="Una menos">−</button><span class="medida-valor">${b.reps}</span><button class="mas-menos" data-a="reps" data-d="1" aria-label="Una más">+</button></div></div>`;

    let pregunta = '';
    if (esRIR(ej)) {
      const ops = Object.entries(SENS).map(([k, o]) => `<button class="sensacion s-${k}${b.sens === k ? ' on' : ''}" data-a="sens" data-v="${k}" aria-pressed="${b.sens === k}">
          <span class="s-texto"><b>${o.t}</b><span class="s-sub">${o.s}</span></span>
          <span class="puntos" aria-hidden="true">${Array.from({ length: 4 }, (_, i) => `<i class="${i < o.p ? 'lleno' : ''}"></i>`).join('')}</span></button>`).join('');
      pregunta = `<div class="pila"><h2 class="h2">¿Cómo te sentiste?</h2><span class="nota">Al terminar, ¿cuántas reps más podrías haber hecho bien?</span></div>
        <div class="sensaciones${b.sens ? ' elegido' : ''}">${ops}</div>
        ${b.sens ? `<p class="tarjeta nota">${SENS[b.sens].msg}</p>` : ''}`;
    } else if (esExplosivo(ej)) {
      const ops = Object.entries(EXPL).map(([k, o]) => `<button class="sensacion s-${k === 'ok' ? 'ok' : 'corte'}${b.sens === k ? ' on' : ''}" data-a="sens" data-v="${k}" aria-pressed="${b.sens === k}">
          <span class="s-texto"><b>${o.t}</b><span class="s-sub">${o.s}</span></span></button>`).join('');
      pregunta = `<h2 class="h2">¿Cómo salió la serie?</h2><div class="sensaciones${b.sens ? ' elegido' : ''}">${ops}</div>
        <p class="nota centro">Sin "cuántas te sobraban": si baja la velocidad o la altura, corta la serie. Este ejercicio no sube de peso solo; queda anotado.</p>`;
    } else {
      pregunta = `<p class="nota">Sin llegar al fallo. Este ejercicio no sube de peso solo; queda anotado.</p>`;
    }

    const sigH = (() => { const i = hs.indexOf(h); return hs.slice(i + 1).find((x) => !hecho(x, c2) && !(x.id === id && x.n === n)) || null; })();
    let txt;
    if (!sigH) txt = 'Guardar y terminar';
    else if (h && h.par && !h.ultimoDelPar) txt = `Guardar y pasar a ${corto(ver(sigH.id, c2.semana, c2.dia.id).ej.nombre)}`;
    else { const sec = segundosDe(ej.descanso); txt = sec ? `Guardar y descansar ${reloj(sec)}` : 'Guardar y seguir'; }
    const listo = b.sens != null;
    const deshacer = r?.series.length ? `<button class="boton blanco" data-a="deshacer" data-id="${esc(id)}">Borrar la última serie anotada</button>` : '';
    return `
      <div class="barra"><a class="volver" href="#/hoy">${ICO.atras} Sesión</a>${tS ? crono(tS) : ''}<div class="series-puntos" aria-label="Serie ${n} de ${p.series}">${puntos}</div></div>
      <div class="pila"><span class="etiqueta">Serie ${n} de ${p.series}${ej.superserie ? ` · Superserie ${esc(ej.superserie)}` : ''}${p.fase !== 'Carga' ? ` · ${esc(p.fase)}` : ''}</span>
        <h1 class="titulo titulo-ej">${esc(ej.nombre)}</h1><span class="sub">Plan: ${esc(dosis(ej, p))} · descanso ${esc(minus(ej.descanso))}</span></div>
      <div class="fila envuelve">${window.ENTRENO_GUIAS?.guia(ej.guia) ? `<a class="como" href="#/guia/${encodeURIComponent(ej.guia)}">${ICO.play}<span>Cómo se hace</span></a>` : ''}
        ${v.nivel ? `<a class="como cambia" href="#/niveles">${ICO.nivel}<span>Nivel ${v.nivel} · cambiar</span></a>` : alternativas(id).length ? `<a class="como cambia" href="#/cambiar/${encodeURIComponent(id)}/${n}">${ICO.cambiar}<span>${v.alt ? 'Cambiar o volver' : 'Cambiar ejercicio'}</span></a>` : ''}</div>
      ${v.alt ? `<p class="nota">En lugar de <b>${esc(EJ[id].ej.nombre)}</b>. Trabaja lo mismo y cuenta igual para tu progreso.</p>` : ''}
      ${v.alt?.calibrar && !calibrado(id, v.alt) ? `<div class="aviso">${ICO.info}<span><b>Peso aproximado:</b> cada máquina pesa distinto. Haz la 1.ª serie, marca cómo te sentiste y ajusta con − y +. Desde ahí la app lo calcula con tus datos.</span></div>` : ''}
      ${ej.nota ? `<div class="aviso">${esExplosivo(ej) ? ICO.rayo : ICO.info}<span>${esc(ej.nota)}</span></div>` : ''}
      <div class="medidas">${medidas}</div>
      ${pregunta}
      <div class="empuje"></div>
      <button class="boton" data-a="guardarSerie" data-id="${esc(id)}" data-n="${n}" ${listo ? '' : 'disabled'}>${listo ? esc(txt) : esExplosivo(ej) ? 'Elige cómo salió' : 'Elige cómo te sentiste'}</button>
      ${deshacer}`;
  }

  function guardarSerie(id, n) {
    const c = ctx(); const { ej } = EJ[id]; const b = ui.borrador; const v = ver(id, c.semana, c.dia.id); const p = v.p;
    if (!b || b.sens == null) return;
    despertarAudio();
    let r = registroDe(id, c);
    if (!r) { r = { fecha: c.fecha, semana: c.semana, dia_id: c.dia.id, ejercicio_id: id, series: [], comentario: null }; S.registros.push(r); }
    ui.diaId = c.dia.id;
    const serie = { n, kg: b.kg ?? null, reps: b.reps, rir_real: esRIR(ej) ? SENS[b.sens].rir : null, hora: Date.now() };
    if (esRIR(ej)) serie.sensacion = SENS[b.sens].t;
    if (esExplosivo(ej)) serie.explosiva = b.sens === 'ok';
    if (v.alt) serie.alt = v.alt.id;
    if (v.nivel) serie.nivel = v.nivel;
    r.series = r.series.filter((s) => s.n !== n).concat(serie).sort((a, x) => a.n - x.n);
    r.semana = c.semana;
    guardar();
    ui.borrador = null;
    const hs = huecos(c); const h = hs.find((x) => x.id === id && x.n === n);
    const sig = siguiente(c);
    let destino;
    if (!sig) destino = '#/resumen';
    else if (h && h.par && !h.ultimoDelPar && sig.id !== id) destino = `#/serie/${encodeURIComponent(sig.id)}/${sig.n}`;
    else {
      const sec = segundosDe(ej.descanso);
      if (sec > 0) { S.descanso = { fin: Date.now() + sec * 1000, total: sec, sig, pausa: null, avisado: false, de: id }; guardar(); destino = '#/descanso'; }
      else destino = `#/serie/${encodeURIComponent(sig.id)}/${sig.n}`;
    }
    const terminado = r.series.length >= p.series;
    const aj = terminado && esRIR(ej) && S.ajustes.avisos ? calcularAjuste(id, r, c) : null;
    if (aj) { S.ajustePendiente = { ...aj, destino }; guardar(); ir('#/ajuste'); } else ir(destino);
  }

  // ---------- Aviso: el plan se ajustó ----------
  function calcularAjuste(id, r, c) {
    const { ej } = EJ[id];
    // Se muestra en el ejercicio que harás: el reemplazo de esta sesión o el fijo.
    const alt = altDe(id, r.series.find((s) => s.alt)?.alt) || altDe(id, S.reemplazos.fijo[id]);
    const ve = alt ? efectivoAlt(ej, alt) : ej;
    const antes = calcular(id, r); const ahora = calcular(id);
    const cA = (x) => convertir(ej, alt, x, antes); const cD = (x) => convertir(ej, alt, x, ahora);
    const distinto = (a, d) => Math.abs(Number(a.carga) - Number(d.carga)) > 0.01 || a.reps !== d.reps;
    const calibro = !!alt?.calibrar && ahora.cal?.[alt.id] != null && antes.cal?.[alt.id] == null;
    const filas = [];
    for (let w = c.semana + 1; w <= 12 && filas.length < 3; w++) {
      const a = cA(antes.semanas[w]); const d = cD(ahora.semanas[w]);
      if (ahora.semanas[w].fase !== 'Carga') continue;
      if (distinto(a, d)) filas.push({ semana: w, antes: cortaDosis(ve, a), ahora: cortaDosis(ve, d) });
    }
    const wm = semanaMeta(ej);
    const ma = cA(antes.semanas[wm]); const md = cD(ahora.semanas[wm]);
    const metaCambia = distinto(ma, md);
    if (!filas.length && !metaCambia) return null;
    const estAntes = avanzar(antes.est, antes.estSem, c.semana); const estAhora = ahora.est;
    const sube = calibro ? Number(cD(ahora.semanas[c.semana + 1] || ahora.semanas[12]).carga) > Number(cA(antes.semanas[c.semana + 1] || antes.semanas[12]).carga)
      : md.carga > ma.carga || (md.carga === ma.carga && md.reps > ma.reps) || (!metaCambia && estAhora >= estAntes);
    const sens = r.series.map((s) => s.sensacion).filter(Boolean);
    const comun = sens.length ? moda(sens) : null;
    return {
      id, fecha: r.fecha, sube, filas, comun, veces: sens.filter((s) => s === comun).length, total: r.series.length,
      estAntes: estAntes - antes.bw, estAhora: estAhora - ahora.bw, bw: !!ej.peso_corporal,
      metaSemana: wm, metaAntes: cortaDosis(ve, ma), metaAhora: cortaDosis(ve, md), metaCambia, nombre: ve.nombre, calibro,
    };
  }

  function vistaAjuste() {
    const a = S.ajustePendiente;
    if (!a || !EJ[a.id]) { ir('#/hoy'); return ''; }
    const { ej } = EJ[a.id];
    const fuerza = (x) => (a.bw ? `tu peso + ${num(x)} kg` : `${num(x)} kg`);
    const filas = a.filas.map((f) => `<div class="cambio"><span class="c-sem">Semana ${f.semana}</span><span class="c-antes">${esc(f.antes)}</span><span class="c-ahora">${esc(f.ahora)}</span></div>`).join('');
    return `
      <div class="fila"><span class="icono-grande${a.sube ? '' : ' baja'}">${a.sube ? ICO.arriba : ICO.abajo}</span><span class="etiqueta">Plan ajustado automáticamente</span></div>
      <div class="pila g8"><h1 class="titulo">${a.sube ? `Tu ${esc(minus(corto(a.nombre || ej.nombre)))} subió` : `Ajustamos tu ${esc(minus(corto(a.nombre || ej.nombre)))}`}</h1>
        <p class="sub">${a.calibro ? `Era tu primera vez con esta máquina y cada máquina pesa distinto. Con lo que marcaste, la app <b>calibró su peso</b>: tu fuerza estimada no cambia, solo el peso que te toca en ella.`
          : `${a.comun ? `Marcaste <b>${esc(a.comun)}</b> en ${a.veces} de ${a.total} series. ` : ''}Tu fuerza estimada pasó de ${fuerza(a.estAntes)} a <b>${fuerza(a.estAhora)}</b>, así que las semanas que faltan ya están recalculadas.`}</p></div>
      <div class="tarjeta cambios"><span class="nota"><b>Lo que cambia</b></span>${filas || '<span class="nota">Las próximas semanas quedan igual; cambia la meta.</span>'}
        <div class="meta"><span class="m-txt">Meta de la semana ${a.metaSemana}</span>${a.metaCambia ? `<span class="m-antes">${esc(a.metaAntes)}</span>` : ''}<span class="m-ahora">${esc(a.metaAhora)}</span></div></div>
      <div class="aviso${a.calibro ? ' oculto' : ''}">${ICO.info}<span><b>Modo ${S.ajustes.modo}.</b> Sube como máximo ${S.ajustes.modo === 'conservador' ? '1 escalón' : '2 escalones'} por semana. Un mal día mantiene el peso; dos seguidos lo bajan.</span></div>
      <div class="empuje"></div>
      <button class="boton" data-a="ajusteOk">¡Vamos!</button>
      <button class="boton borde" data-a="ajusteNo">Prefiero mantener el plan anterior</button>`;
  }

  // ---------- Descanso ----------
  function restante() {
    const d = S.descanso; if (!d) return 0;
    return Math.max(0, Math.ceil(((d.pausa ?? d.fin) - (d.pausa != null ? 0 : Date.now())) / 1000));
  }
  function vistaDescanso() {
    const d = S.descanso;
    if (!d) { ir('#/hoy'); return ''; }
    const c = ctx(); const s = d.sig; const vs = s && EJ[s.id] ? ver(s.id, c.semana, c.dia.id) : null;
    const ej = vs?.ej || null; const p = vs?.p || null;
    return `
      <div class="barra"><a class="volver" href="#/hoy">${ICO.atras} Sesión</a><span class="etiqueta">${esc(corto(EJ[d.de] ? ver(d.de, c.semana, c.dia.id).ej.nombre : ''))} · descanso ${reloj(d.total)}</span></div>
      <div class="reloj"><svg viewBox="0 0 280 280" aria-hidden="true"><circle cx="140" cy="140" r="120" fill="none" stroke="#232842" stroke-width="18"/><circle id="aro" cx="140" cy="140" r="120" fill="none" stroke="#FF6B2C" stroke-width="18" stroke-linecap="round" stroke-dasharray="754" stroke-dashoffset="0"/></svg>
        <div class="reloj-texto"><span class="reloj-num" id="relojNum" role="timer">${reloj(restante())}</span><span class="reloj-sub" id="relojSub">de ${reloj(d.total)}</span></div></div>
      ${(() => { const t = tiempoSes(c.semana, c.dia.id); return t ? `<p class="nota centro">Llevas entrenando ${crono(t)} · empezaste ${horaTxt(t.ini)}</p>` : ''; })()}
      <div class="botones3"><button class="chico" data-a="tiempo" data-d="-15">−15 s</button><button class="chico" data-a="pausa" id="pausaBtn">${d.pausa != null ? 'Seguir' : 'Pausa'}</button><button class="chico" data-a="tiempo" data-d="30">+30 s</button></div>
      <div class="empuje"></div>
      ${ej ? (() => {
        const g = window.ENTRENO_GUIAS?.guia(ej.guia);
        return `<div class="tarjeta fila g12">${g ? `<svg class="figura mini" data-figura="${esc(g.fig)}" aria-hidden="true"></svg>` : ''}
          <div class="pila"><span class="nota"><b>Próxima</b></span><b class="h2">${esc(ej.nombre)}</b><span class="nota">Serie ${s.n} de ${p.series} · ${esc(typeof p.carga === 'number' ? cortaDosis(ej, p) : `${p.reps} · ${p.carga}`)}</span>
          ${g ? `<a class="como" href="#/guia/${encodeURIComponent(ej.guia)}">${ICO.play}<span>Cómo se hace</span></a>` : ''}</div></div>`;
      })() : ''}
      <span class="nota centro">Vibra al terminar si tienes la app abierta.</span>
      <button class="boton" data-a="listo">Ya estoy listo</button>`;
  }
  function tic() {
    const d = S.descanso; const $n = document.getElementById('relojNum');
    if (!d || !$n) { clearInterval(ui.reloj); ui.reloj = null; return; }
    const s = d.pausa != null ? Math.ceil(d.pausa / 1000) : restante();
    $n.textContent = reloj(s);
    const aro = document.getElementById('aro');
    if (aro) aro.setAttribute('stroke-dashoffset', String(754 * (1 - Math.min(s, d.total) / d.total)));
    document.getElementById('relojSub').textContent = s === 0 ? '¡A la siguiente serie!' : d.pausa != null ? 'En pausa' : `de ${reloj(d.total)}`;
    if (s === 0 && !d.avisado) { d.avisado = true; guardar(); avisarFin(); }
  }
  function despertarAudio() {
    try { ui.audio ||= new (window.AudioContext || window.webkitAudioContext)(); if (ui.audio.state === 'suspended') ui.audio.resume(); } catch { /* sin audio */ }
  }
  function avisarFin() {
    if (navigator.vibrate) navigator.vibrate([300, 150, 300, 150, 500]);
    try {
      const a = ui.audio; if (!a) return;
      [0, 0.35].forEach((t) => {
        const o = a.createOscillator(); const g = a.createGain();
        o.frequency.value = 880; g.gain.setValueAtTime(0.0001, a.currentTime + t);
        g.gain.exponentialRampToValueAtTime(0.3, a.currentTime + t + 0.02);
        g.gain.exponentialRampToValueAtTime(0.0001, a.currentTime + t + 0.25);
        o.connect(g).connect(a.destination); o.start(a.currentTime + t); o.stop(a.currentTime + t + 0.3);
      });
    } catch { /* sin audio */ }
  }

  // ---------- Guía de técnica ----------
  function vistaGuia(id) {
    const ej = ficha(id);
    if (!ej) { ir('#/menu'); return ''; }
    const g = window.ENTRENO_GUIAS?.guia(id);
    const video = `https://www.youtube.com/results?search_query=${encodeURIComponent(`${ej.nombre} técnica`)}`;
    return `
      <div class="barra"><button class="volver" data-a="volverGuia">${ICO.atras} Volver</button><span class="etiqueta">Cómo se hace</span></div>
      <h1 class="titulo titulo-ej">${esc(ej.nombre)}</h1>
      ${g ? `<div class="tarjeta figura-caja"><svg class="figura" data-figura="${esc(g.fig)}" role="img" aria-label="Dibujo animado de ${esc(ej.nombre)}"></svg></div>
        <p class="sub"><b>Trabaja:</b> ${esc(g.trabaja)}</p>
        <ol class="pasos">${g.pasos.map((x) => `<li>${esc(x)}</li>`).join('')}</ol>
        <div class="aviso evita">${ICO.alerta}<span><b>Evita:</b> ${esc(g.evita)}</span></div>` : '<p class="nota">Aún no hay guía para este ejercicio.</p>'}
      ${ej.nota ? `<div class="aviso">${ICO.info}<span>${esc(ej.nota)}</span></div>` : ''}
      <a class="boton blanco" href="${esc(video)}" target="_blank" rel="noopener">Ver videos en YouTube ${ICO.flecha}</a>
      <div class="empuje"></div>
      <button class="boton" data-a="volverGuia">Entendido</button>`;
  }

  // ---------- Resumen de la sesión ----------
  function vistaResumen() {
    const c = ctx();
    if (!c.dia) { ir('#/hoy'); return ''; }
    const regs = S.registros.filter((r) => r.semana === c.semana && r.dia_id === c.dia.id);
    const series = regs.flatMap((r) => r.series);
    const tS = tiempoSes(c.semana, c.dia.id);
    const minutos = tS?.fin ? Math.max(1, Math.round((tS.fin - tS.ini) / 60000)) : 0;
    const total = new Set(S.registros.map((r) => claveSes(r.semana, r.dia_id))).size;
    const completa = semanaCompleta(c.semana);
    const sigSem = c.semana + 1;
    const faseSig = sigSem <= 12 ? PLAN.dias[0].ejercicios[1].semanas[sigSem - 1].fase : '';
    const conteo = { mf: 0, b: 0, j: 0, l: 0 };
    for (const s of series) for (const [k, o] of Object.entries(SENS)) if (s.sensacion === o.t) conteo[k]++;
    const totalS = Object.values(conteo).reduce((a, b) => a + b, 0);
    const filas = bloquesDe(c.dia).ejs.map((ej0) => {
      const r = regs.find((x) => x.ejercicio_id === ej0.id);
      const ej = ver(ej0.id, c.semana, c.dia.id).ej;
      if (!r) return `<div class="cambio"><span class="flecha">–</span><span class="c-nombre">${esc(corto(ej.nombre))}</span><span class="c-nota">No se hizo</span></div>`;
      if (!esRIR(ej)) return `<div class="cambio"><span class="flecha">✓</span><span class="c-nombre">${esc(corto(ej.nombre))}</span><span class="c-nota">Anotado</span></div>`;
      const antes = calcular(ej0.id, r); const ahora = calcular(ej0.id);
      const altR = altDe(ej0.id, r.series.find((s) => s.alt)?.alt) || ej.alt;
      const cA = (x) => (altR ? convertir(ej0, altR, x, antes) : x); const cD = (x) => (altR ? convertir(ej0, altR, x, ahora) : x);
      const difiere = (w) => { const a = cA(antes.semanas[w]); const d = cD(ahora.semanas[w]); return Math.abs(Number(a.carga) - Number(d.carga)) > 0.01 || a.reps !== d.reps; };
      let w = c.semana + 1; while (w <= 12 && !(ahora.semanas[w].fase === 'Carga' && difiere(w))) w++;
      const wm = semanaMeta(ej);
      if (w > 12 && difiere(wm)) w = wm;
      const cambio = w <= 12;
      const a = cambio ? cA(antes.semanas[w]) : null; const d = cambio ? cD(ahora.semanas[w]) : null;
      const sube = cambio && (d.carga > a.carga || (d.carga === a.carga && d.reps > a.reps));
      const ign = r.ignorar_ajuste;
      const txt = ign ? 'Plan anterior' : !cambio ? 'Sigue igual' : `${w === wm && ahora.semanas[w].fase !== 'Carga' ? 'Meta' : 'S' + w}: ${esc(cortaDosis(ej, d))}`;
      return `<div class="cambio"><span class="flecha${cambio && sube && !ign ? ' sube' : ''}">${ign || !cambio ? '=' : sube ? '↑' : '↓'}</span><span class="c-nombre">${esc(corto(ej.nombre))}</span>
        <span class="c-nota${cambio && sube && !ign ? ' sube' : ''}">${txt}</span></div>`;
    }).join('');
    const rep = (k, cl) => `<span class="${cl}" data-flex="${conteo[k]}"></span>`;
    return `
      <div class="tarjeta azul pila g8"><span class="nota">Sesión ${nSesion(c.dia)} de 4 · ${esc(c.dia.nombre)} · Semana ${c.semana}</span>
        <h1 class="titulo">${series.length ? '¡Sesión terminada!' : 'Aún no hay series hoy'}</h1>
        ${tS?.fin ? `<span class="nota">De ${horaTxt(tS.ini)} a ${horaTxt(tS.fin)} · ${durTxt(tS.fin - tS.ini)}</span>` : ''}
        <div class="cifras"><div class="cifra"><b>${series.length}</b><span>series</span></div><div class="cifra"><b>${minutos || '–'}</b><span>minutos</span></div><div class="cifra"><b>${total}</b><span>${total === 1 ? 'sesión en total' : 'sesiones en total'}</span></div></div></div>
      ${completa && series.length ? `<div class="tarjeta durazno pila"><b class="h2">¡Semana ${c.semana} completa!</b><span class="nota">${sigSem <= 12 ? `Tu próxima sesión ya es de la semana ${sigSem}${faseSig ? ` (${esc(minus(faseSig))})` : ''}.` : 'Terminaste las 12 semanas. ¡Enorme!'}</span></div>` : ''}
      ${totalS ? `<div class="tarjeta pila g8"><b>Cómo te sentiste en ${totalS} series</b>
        <div class="reparto" aria-hidden="true">${rep('mf', 's-mf')}${rep('b', 's-b')}${rep('j', 's-j')}${rep('l', 's-l')}</div>
        <div class="leyenda"><span><i class="s-mf"></i>Muy fácil · ${conteo.mf}</span><span><i class="s-b"></i>Bien · ${conteo.b}</span><span><i class="s-j"></i>Justo · ${conteo.j}</span><span><i class="s-l"></i>Al límite · ${conteo.l}</span></div></div>` : ''}
      <div class="tarjeta cambios"><b>Cambios en tu plan</b>${filas}</div>
      ${PLIO && c.dia.ejercicios.some((e) => esSlotPlio(e.id)) && series.length ? tarjetaSaltos(false) : ''}
      <div class="empuje"></div>
      <button class="boton" data-a="copiar">Copiar resumen para Claude</button>
      <button class="boton blanco" data-a="listoResumen">Listo</button>`;
  }

  // ---------- Progreso ----------
  function vistaProgreso() {
    const basicos = Object.values(EJ).map((x) => x.ej).filter((e) => e.tipo === 'Básico');
    const sel = ui.progresoSel && EJ[ui.progresoSel] ? ui.progresoSel : basicos[0].id;
    const { ej } = EJ[sel]; const k = calcular(sel); const bw = k.bw;
    const chips = basicos.map((e) => `<button class="pastilla${e.id === sel ? ' tinta' : ''}" data-a="progreso" data-id="${esc(e.id)}" aria-pressed="${e.id === sel}">${esc(corto(e.nombre).replace('Peso muerto rumano', 'P. muerto rumano').replace(' de pie', ''))}</button>`).join('');
    const ultimo = k.hist.length ? k.hist[k.hist.length - 1] : null;
    const actual = ultimo ? avanzar(ultimo.est, ultimo.semana, Math.min(12, (ctx().semanaActual || 1))) : k.inicial;
    const delta = actual - k.inicial;
    const val = (x) => (bw ? `+${num(x - bw)} kg` : `${num(x)} kg`);
    // Gráfico
    const planY = Array.from({ length: 12 }, (_, i) => avanzar(k.inicial, 1, i + 1));
    const reales = k.hist.map((h) => ({ x: h.semana, y: h.est }));
    const proy = ultimo ? Array.from({ length: 13 - ultimo.semana }, (_, i) => ({ x: ultimo.semana + i, y: avanzar(ultimo.est, ultimo.semana, ultimo.semana + i) })) : [];
    const todos = [...planY, ...reales.map((p) => p.y), ...proy.map((p) => p.y)];
    let lo = Math.min(...todos); let hi = Math.max(...todos); const pad = Math.max(1, (hi - lo) * 0.15); lo -= pad; hi += pad;
    const X = (w) => 36 + (w - 1) * ((332 - 36) / 11); const Y = (v) => 172 - ((v - lo) / (hi - lo)) * 150;
    const pts = (arr) => arr.map((p) => `${X(p.x).toFixed(1)},${Y(p.y).toFixed(1)}`).join(' ');
    const grid = [0, 1, 2, 3].map((i) => { const v = lo + ((hi - lo) * i) / 3; return `<line x1="34" y1="${Y(v).toFixed(1)}" x2="336" y2="${Y(v).toFixed(1)}" stroke="#E8EBF1"/><text x="0" y="${(Y(v) + 4).toFixed(1)}" font-size="11" fill="#5A6072">${num(bw ? v - bw : v, 0)}</text>`; }).join('');
    const desc = [4, 8].map((w) => `<rect x="${(X(w) - 9).toFixed(1)}" y="18" width="18" height="156" fill="#F2F4F7"/>`).join('');
    const svg = `<svg class="grafico" viewBox="0 0 340 200" role="img" aria-label="Fuerza estimada por semana de ${esc(ej.nombre)}">
      ${grid}${desc}
      <polyline fill="none" stroke="#9AA0B0" stroke-width="2" stroke-dasharray="5 5" points="${pts(planY.map((y, i) => ({ x: i + 1, y })))}"/>
      ${proy.length > 1 ? `<polyline fill="none" stroke="#FF6B2C" stroke-width="2.5" stroke-dasharray="2 5" stroke-linecap="round" points="${pts(proy)}"/>` : ''}
      ${reales.length > 1 ? `<polyline fill="none" stroke="#FF6B2C" stroke-width="3.5" stroke-linecap="round" stroke-linejoin="round" points="${pts(reales)}"/>` : ''}
      ${reales.map((p) => `<circle cx="${X(p.x).toFixed(1)}" cy="${Y(p.y).toFixed(1)}" r="5" fill="#FF6B2C" stroke="#FFFFFF" stroke-width="2"/>`).join('')}
      ${[1, 4, 8, 12].map((w) => `<text x="${(X(w) - 8).toFixed(1)}" y="196" font-size="11" fill="#5A6072">S${w}</text>`).join('')}
    </svg>`;
    const meta = k.semanas[12]; const metaPlan = ej.semanas[11];
    const otros = basicos.filter((e) => e.id !== sel).map((e) => {
      const m = calcular(e.id).semanas[12];
      return `<div class="cambio"><span class="c-nombre">${esc(corto(e.nombre))}</span><span class="c-nota${m.ajustado ? ' sube' : ''}">Meta ${esc(cortaDosis(e, m))}</span></div>`;
    }).join('');
    return `
      <div class="barra"><a class="volver" href="#/menu">${ICO.atras} Inicio</a></div>
      <h1 class="titulo">Progreso</h1>
      <div class="fila envuelve">${chips}</div>
      <div class="tarjeta pila g8">
        <div class="fila entre"><div class="pila"><span class="nota"><b>Fuerza estimada hoy (1RM)${bw ? ' · con lastre' : ''}</b></span><span class="grande">${val(actual)}</span></div>
          <span class="delta${delta < 0 ? ' baja' : ''}">${delta >= 0 ? '+' : ''}${num(delta)} kg</span></div>
        ${svg}
        <div class="leyenda-graf"><span><i class="l-tu"></i>Tú</span><span><i class="l-va"></i>Hacia dónde vas</span><span><i class="l-plan"></i>Plan original</span><span>Gris: descarga</span></div>
        ${k.hist.length ? '' : '<span class="nota">Aún no hay registros de este ejercicio: ves el plan original.</span>'}
      </div>
      <div class="meta"><span class="m-txt">Meta semana 12 · prueba</span>${meta.ajustado ? `<span class="m-antes">${esc(cortaDosis(ej, metaPlan))}</span>` : ''}<span class="m-ahora">${esc(cortaDosis(ej, meta))}</span></div>
      <p class="nota">La meta no es un techo: se mueve con cada registro.</p>
      <div class="tarjeta cambios"><b>Los otros básicos</b>${otros}</div>`;
  }

  // ---------- Datos y ajustes ----------
  function textoClaude() {
    const c = ctx(); const L = [];
    L.push(`Resumen de mi entrenamiento (app Entreno) · ${fechaCorta(hoyISO())}/${hoy().getFullYear()}`);
    L.push(`Plan: ${PLAN.programa.nombre} (versión ${PLAN.version}), 4 sesiones por semana en orden, sin días fijos. Semana actual: ${c.semanaActual ?? '–'} de 12. Peso corporal: ${num(S.ajustes.peso)} kg. Ajuste automático: ${S.ajustes.modo}.`);
    L.push('Cómo leer: "sobraban" = reps en reserva (RIR) que marqué. Muy fácil = 4+, Bien = 3, Justo = 2, Al límite = 0–1.');
    L.push('');
    L.push('Básicos · 1RM estimado al inicio → hoy · meta semana 12 (plan original → ahora):');
    for (const { ej } of Object.values(EJ)) {
      if (ej.tipo !== 'Básico') continue;
      const k = calcular(ej.id); const f = (x) => (ej.peso_corporal ? `peso+${num(x - k.bw)}` : num(x));
      L.push(`- ${ej.nombre}: ${f(k.inicial)} → ${f(k.est)} kg · meta ${cortaDosis(ej, ej.semanas[11])} → ${cortaDosis(ej, k.semanas[12])}`);
    }
    const fijos = Object.entries(S.reemplazos.fijo).filter(([id, a]) => EJ[id] && ALT[a]);
    if (fijos.length) { L.push(''); L.push('Reemplazos fijos (el peso se convierte al ejercicio original): ' + fijos.map(([id, a]) => `${EJ[id].ej.nombre} → ${ALT[a].nombre}`).join('; ')); }
    const cals = Object.values(EJ).flatMap(({ ej }) => Object.keys(calcular(ej.id).cal || {}).map((aId) => ({ ej, a: altDe(ej.id, aId) }))).filter((x) => x.a);
    if (cals.length) {
      L.push(''); L.push('Máquinas calibradas con mi 1.ª sesión en ellas (se corrigió el peso de la máquina; mi fuerza estimada no cambió):');
      for (const { ej, a } of cals) {
        const k = calcular(ej.id); let w = Math.min(12, Math.max(1, c.semanaActual || 1, k.ultSem + 1)); while (w < 12 && k.semanas[w].fase !== 'Carga') w++;
        L.push(`- ${a.nombre} (por ${ej.nombre}): S${w} ${cortaDosis(efectivoAlt(ej, a), convertir(ej, a, k.semanas[w]))}`);
      }
    }
    if (PLIO) { const e = estadoPlio(); L.push(`Pliometría: nivel ${e.nivel} de ${e.tope} (${nivelDe(e.nivel)?.nombre}); desbloqueado hasta el ${e.max}.`); }
    const ajustados = Object.values(EJ).filter(({ ej }) => esRIR(ej) && calcular(ej.id).desviado);
    if (ajustados.length) {
      L.push(''); L.push('Ejercicios con el plan ajustado (próximas semanas de carga):');
      for (const { ej } of ajustados) {
        const k = calcular(ej.id); const prox = [];
        for (let w = (c.semanaActual || 1); w <= 12 && prox.length < 3; w++) if (k.semanas[w].fase === 'Carga' && k.semanas[w].ajustado) prox.push(`S${w} ${cortaDosis(ej, k.semanas[w])} (antes ${cortaDosis(ej, { carga: k.semanas[w].cargaPlan, reps: k.semanas[w].repsPlan })})`);
        if (prox.length) L.push(`- ${ej.nombre}: ${prox.join('; ')}`);
      }
    }
    L.push(''); L.push('Registros (más recientes primero, hasta 60):');
    const regs = [...S.registros].sort((a, b) => b.fecha.localeCompare(a.fecha)).slice(0, 60);
    for (const r of regs) {
      const ej = EJ[r.ejercicio_id]?.ej; if (!ej) continue;
      const s = r.series.map((x) => `${x.kg != null ? ((x.alt ? ALT[x.alt]?.peso_corporal : ej.peso_corporal) ? '+' + num(x.kg) : num(x.kg)) : '-'}×${x.reps}${x.rir_real != null ? ` (sobraban ${x.rir_real >= 4 ? '4+' : x.rir_real < 1 ? '0-1' : num(x.rir_real)})` : x.explosiva === false ? ' (corté antes)' : x.explosiva ? ' (explosiva)' : ''}`).join(', ');
      const como = [...new Set(r.series.map((x) => (x.alt && ALT[x.alt] ? `hecho como ${ALT[x.alt].nombre}` : x.nivel && variante(r.ejercicio_id, x.nivel) ? `nivel ${x.nivel}: ${variante(r.ejercicio_id, x.nivel).nombre}` : x.nivel ? `nivel ${x.nivel}` : '')).filter(Boolean))];
      L.push(`${fechaCorta(r.fecha)} S${r.semana} ${EJ[r.ejercicio_id].dia.nombre} · ${ej.nombre}${como.length ? ` (${como.join('; ')})` : ''}: ${s}${r.ignorar_ajuste ? ' [mantuve el plan anterior]' : ''}`);
    }
    const ban = Object.entries(S.banderas).filter(([, v]) => v.piernas).map(([k, v]) => {
      if (k.startsWith('s')) { const [w, d] = k.slice(1).split('|'); return `S${w} ${PLAN.dias.find((x) => x.id === d)?.nombre || d}: piernas ${v.piernas.toLowerCase()} por el básquet`; }
      return `${fechaCorta(k)}: piernas ${v.piernas.toLowerCase()} tras el básquet`;
    });
    if (ban.length) { L.push(''); L.push('Notas: ' + ban.join('; ')); }
    const dur = [...new Set(S.registros.map((r) => claveSes(r.semana, r.dia_id)))].map((k) => {
      const [w, d] = k.split('|'); const t = tiempoSes(Number(w), d);
      return t?.fin ? { t: t.ini, txt: `${fechaCorta(iso(new Date(t.ini)))} S${w} ${PLAN.dias.find((x) => x.id === d)?.nombre || d}: ${horaTxt(t.ini)}–${horaTxt(t.fin)} (${durTxt(t.fin - t.ini)})` } : null;
    }).filter(Boolean).sort((a, b) => b.t - a.t).slice(0, 12);
    if (dur.length) { L.push(''); L.push('Duración de las sesiones (desde que abrí la 1.ª serie hasta la última anotada):'); dur.forEach((x) => L.push(`- ${x.txt}`)); }
    const salt = Object.entries(S.cerradas).filter(([, v]) => v === 'saltada').map(([k]) => { const [w, d] = k.split('|'); return `S${w} ${PLAN.dias.find((x) => x.id === d)?.nombre || d}`; });
    if (salt.length) L.push('Sesiones saltadas: ' + salt.join('; '));
    return L.join('\n');
  }
  async function copiar(txt) {
    try { await navigator.clipboard.writeText(txt); toast('Copiado. Pégalo en un chat con Claude.'); }
    catch {
      const t = document.createElement('textarea'); t.value = txt; document.body.appendChild(t); t.select();
      try { document.execCommand('copy'); toast('Copiado. Pégalo en un chat con Claude.'); } catch { toast('No se pudo copiar. Usa "Bajar JSON".'); }
      t.remove();
    }
  }
  function descargar(nombre, tipo, texto) {
    const url = URL.createObjectURL(new Blob([texto], { type: tipo }));
    const a = document.createElement('a'); a.href = url; a.download = nombre; document.body.appendChild(a); a.click();
    setTimeout(() => { URL.revokeObjectURL(url); a.remove(); }, 1000);
    S.ajustes.ultimoRespaldo = new Date().toISOString(); guardar();
  }
  const COLS = ['fecha', 'semana', 'dia_id', 'ejercicio_id', 'ejercicio', 'serie', 'kg', 'reps', 'rir_real', 'sensacion', 'explosiva', 'ignorar_ajuste', 'comentario', 'reemplazo', 'nivel'];
  const csvCampo = (v) => { const s = v == null ? '' : String(v); return /[",\n;]/.test(s) ? `"${s.replace(/"/g, '""')}"` : s; };
  function aCSV() {
    const filas = [COLS.join(',')];
    for (const r of S.registros) for (const s of r.series) {
      filas.push([r.fecha, r.semana, r.dia_id, r.ejercicio_id, EJ[r.ejercicio_id]?.ej.nombre || '', s.n, s.kg, s.reps, s.rir_real, s.sensacion, s.explosiva, r.ignorar_ajuste ? 'true' : '', r.comentario, s.alt || '', s.nivel ?? ''].map(csvCampo).join(','));
    }
    return filas.join('\n');
  }
  function leerCSV(texto) {
    const filas = []; let fila = []; let campo = ''; let q = false;
    for (let i = 0; i < texto.length; i++) {
      const ch = texto[i];
      if (q) { if (ch === '"' && texto[i + 1] === '"') { campo += '"'; i++; } else if (ch === '"') q = false; else campo += ch; }
      else if (ch === '"') q = true;
      else if (ch === ',') { fila.push(campo); campo = ''; }
      else if (ch === '\n' || ch === '\r') { if (ch === '\r' && texto[i + 1] === '\n') i++; fila.push(campo); filas.push(fila); fila = []; campo = ''; }
      else campo += ch;
    }
    if (campo || fila.length) { fila.push(campo); filas.push(fila); }
    const cab = filas.shift().map((x) => x.trim());
    const idx = (k) => cab.indexOf(k);
    const regs = new Map();
    for (const f of filas) {
      if (!f[idx('fecha')]) continue;
      const key = `${f[idx('semana')]}|${f[idx('dia_id')]}|${f[idx('ejercicio_id')]}`;
      if (!regs.has(key)) regs.set(key, { fecha: f[idx('fecha')], semana: Number(f[idx('semana')]), dia_id: f[idx('dia_id')], ejercicio_id: f[idx('ejercicio_id')], series: [], comentario: f[idx('comentario')] || null, ignorar_ajuste: f[idx('ignorar_ajuste')] === 'true' });
      const nb = (x) => (x === '' || x == null ? null : Number(x));
      const s = { n: Number(f[idx('serie')]), kg: nb(f[idx('kg')]), reps: Number(f[idx('reps')]), rir_real: nb(f[idx('rir_real')]) };
      if (f[idx('sensacion')]) s.sensacion = f[idx('sensacion')];
      if (f[idx('explosiva')] === 'true' || f[idx('explosiva')] === 'false') s.explosiva = f[idx('explosiva')] === 'true';
      if (idx('reemplazo') >= 0 && f[idx('reemplazo')]) s.alt = f[idx('reemplazo')];
      if (idx('nivel') >= 0 && f[idx('nivel')]) s.nivel = Number(f[idx('nivel')]);
      regs.get(key).series.push(s);
    }
    return [...regs.values()];
  }
  function importar(archivo) {
    const fr = new FileReader();
    fr.onload = () => {
      try {
        const txt = String(fr.result);
        let nuevos; let ajustes = null; let banderas = null;
        if (archivo.name.toLowerCase().endsWith('.csv')) nuevos = leerCSV(txt);
        else { const d = JSON.parse(txt); nuevos = d.registros; ajustes = d.ajustes; banderas = d.banderas; }
        if (!Array.isArray(nuevos)) throw new Error('formato');
        if (!confirm(`Se reemplazarán tus registros por los ${nuevos.length} del archivo. ¿Seguir?`)) return;
        S.registros = nuevos.filter((r) => r && r.ejercicio_id && Array.isArray(r.series));
        if (ajustes) S.ajustes = { ...S.ajustes, ...ajustes };
        if (banderas) S.banderas = banderas;
        if (!archivo.name.toLowerCase().endsWith('.csv')) {
          const d = JSON.parse(txt);
          S.cerradas = d.cerradas || S.cerradas;
          if (d.reemplazos) S.reemplazos = { fijo: d.reemplazos.fijo || {}, ses: d.reemplazos.ses || {} };
          if (d.plio) S.plio = { ...S.plio, ...d.plio };
          if (d.inicios) S.inicios = d.inicios;
        }
        guardar(); toast('Datos importados.'); render();
      } catch { toast('No pude leer ese archivo. Usa uno exportado desde esta app.'); }
    };
    fr.readAsText(archivo);
  }
  function exportarJSON() {
    return JSON.stringify({ app: 'entreno', formato: 1, exportado: new Date().toISOString(), plan_version: PLAN.version, ajustes: S.ajustes, banderas: S.banderas, cerradas: S.cerradas, reemplazos: S.reemplazos, plio: S.plio, inicios: S.inicios, registros: S.registros }, null, 2);
  }
  function vistaDatos() {
    const a = S.ajustes;
    const ult = a.ultimoRespaldo ? `Último respaldo: ${fechaCorta(iso(new Date(a.ultimoRespaldo)))}.` : 'Aún no has hecho un respaldo.';
    const pasos = Object.values(EJ).map((x) => x.ej).filter(esRIR).map((e) => `<label class="ajuste"><span>${esc(e.nombre)}</span><input type="number" inputmode="decimal" step="0.5" min="0.5" data-c="escalon" data-id="${esc(e.id)}" value="${esc(escalon(e))}" aria-label="Escalón de ${esc(e.nombre)} en kg"></label>`).join('');
    const vista = textoClaude().split('\n').slice(0, 7).join('\n');
    return `
      <div class="barra"><a class="volver" href="#/menu">${ICO.atras} Inicio</a></div>
      <h1 class="titulo">Tus datos</h1>
      <div class="tarjeta tinta pila g8"><b class="h2">Pásaselos a Claude</b>
        <span class="nota">Copia un resumen de tu plan, tus registros y los ajustes. Pégalo en un chat con Claude y pregúntale lo que quieras.</span>
        <pre class="codigo">${esc(vista)}</pre>
        <button class="boton" data-a="copiar">Copiar resumen para Claude</button></div>
      <div class="botones3"><button class="chico" data-a="bajarJSON">Bajar JSON</button><button class="chico" data-a="bajarCSV">Bajar CSV</button><button class="chico" data-a="importar">Importar</button></div>
      <input type="file" id="archivo" accept=".json,.csv,application/json,text/csv" hidden>
      <span class="nota">Todo se guarda solo en este celular. ${ult} Si borras los datos de Chrome, se pierden: baja un respaldo de vez en cuando.</span>
      <h2 class="h2">Ajustes</h2>
      <span class="nota">Vas en la semana ${Math.min(12, semanaActual() || 1)}. Avanza sola cuando completas (o saltas) las 4 sesiones.</span>
      <div class="ajustes">
        <label class="ajuste"><span>Empezaste en la</span><select data-c="semanaInicio">${Array.from({ length: 12 }, (_, i) => `<option value="${i + 1}"${Number(a.semanaInicio) === i + 1 ? ' selected' : ''}>Semana ${i + 1}</option>`).join('')}</select></label>
        <label class="ajuste"><span>Peso corporal (kg)</span><input type="number" inputmode="decimal" step="0.5" data-c="peso" value="${esc(a.peso)}"></label>
        <label class="ajuste"><span>Ajuste automático</span><select data-c="modo"><option value="moderado"${a.modo === 'moderado' ? ' selected' : ''}>Moderado</option><option value="conservador"${a.modo === 'conservador' ? ' selected' : ''}>Conservador</option></select></label>
        <label class="ajuste"><span>Avisarme cuando cambie el plan</span><input type="checkbox" data-c="avisos"${a.avisos ? ' checked' : ''}></label>
      </div>
      <details class="desplegable"><summary>Escalones de peso por ejercicio</summary><p class="nota">Lo mínimo que puedes subir con tus discos o la máquina.</p>${pasos}</details>
      <button class="boton peligro" data-a="borrarTodo">Borrar todos mis datos</button>
      <p class="nota centro">App versión ${APP_VERSION} · Plan versión ${esc(PLAN.version)}<br>${esc((PLAN.cambios || []).join(' '))}</p>`;
  }

  // ---------- Pintar ----------
  function render() {
    if (!PLAN) return;
    const r = ruta();
    if (!S.ajustes.inicio && r.nombre !== 'inicio') { location.replace('#/inicio'); return; }
    let html = ''; let tema = '';
    switch (r.nombre) {
      case 'inicio': html = vistaInicio(); break;
      case 'serie': html = vistaSerie(r.args[0], r.args[1]); break;
      case 'descanso': html = vistaDescanso(); tema = 'oscuro'; break;
      case 'ajuste': html = vistaAjuste(); tema = 'oscuro'; break;
      case 'resumen': html = vistaResumen(); break;
      case 'progreso': html = vistaProgreso(); break;
      case 'datos': html = vistaDatos(); break;
      case 'guia': html = vistaGuia(r.args[0]); break;
      case 'guias': html = vistaGuias(); break;
      case 'cambiar': html = vistaCambiar(r.args[0], r.args[1]); break;
      case 'reemplazos': html = vistaReemplazos(); break;
      case 'niveles': html = vistaNiveles(); break;
      case 'hoy': html = vistaHoy(); break;
      default: html = vistaMenu();
    }
    if (!html) return;
    if (r.nombre !== 'cambiar') ui.altDe = null;
    $app.className = `app ${tema}`; document.body.className = tema;
    $app.innerHTML = html;
    if (r.nombre !== 'guia') ui.previo = location.hash || '#/menu';
    window.ENTRENO_GUIAS?.iniciar($app);
    $app.querySelectorAll('[data-flex]').forEach((el) => { el.style.flexGrow = el.dataset.flex; });
    $app.querySelectorAll('.avance[data-cols]').forEach((el) => { el.style.gridTemplateColumns = `repeat(${el.dataset.cols}, minmax(0, 1fr))`; });
    clearInterval(ui.reloj); ui.reloj = null;
    if (r.nombre === 'descanso') { tic(); ui.reloj = setInterval(tic, 250); }
    clearInterval(ui.crono); ui.crono = null;
    const $cr = $app.querySelectorAll('[data-desde]');
    if ($cr.length) ui.crono = setInterval(() => { $cr.forEach((el) => { el.textContent = cronoTxt(Date.now() - Number(el.dataset.desde)); }); }, 1000);
    pantallaEncendida(r.nombre === 'serie' || r.nombre === 'descanso');
    if (render.ultima !== location.hash) { window.scrollTo(0, 0); render.ultima = location.hash; }
  }
  async function pantallaEncendida(si) {
    try {
      if (si && !ui.wake && 'wakeLock' in navigator && document.visibilityState === 'visible') { ui.wake = await navigator.wakeLock.request('screen'); ui.wake.addEventListener('release', () => { ui.wake = null; }); }
      if (!si && ui.wake) { await ui.wake.release(); ui.wake = null; }
    } catch { /* el navegador no lo permite */ }
  }

  // ---------- Acciones ----------
  const acciones = {
    inicioSemana: (d) => { ui.inicioSemana = Number(d.n); render(); },
    empezar: () => {
      const p = Number(String(document.getElementById('inicioPeso').value).replace(',', '.'));
      S.ajustes.inicio = hoyISO(); S.ajustes.semanaInicio = ui.inicioSemana ?? Number(S.ajustes.semanaInicio) ?? 2;
      if (p > 30 && p < 250) S.ajustes.peso = p;
      guardar(); ui.semana = null; ui.diaId = null; ir('#/menu');
      if (navigator.storage?.persist) navigator.storage.persist();
    },
    sesion: (d) => { ui.diaId = d.id; if (location.hash !== '#/hoy') ir('#/hoy'); else { render(); window.scrollTo(0, 0); } },
    semana: (d) => { const c = ctx(); ui.semana = Math.min(12, Math.max(1, c.semana + Number(d.d))); ui.diaId = null; render(); },
    semanaHoy: () => { ui.semana = null; ui.diaId = null; render(); },
    piernas: (d) => { const c = ctx(); const k = `s${claveSes(c.semana, c.dia.id)}`; S.banderas[k] = { ...(S.banderas[k] || {}), piernas: d.v }; guardar(); render(); },
    saltar: (d) => {
      const c = ctx(); const dia = PLAN.dias.find((x) => x.id === d.id);
      if (!dia || !confirm(`¿Saltar «${dia.nombre}» de la semana ${c.semana}? Si era la última que faltaba, pasas a la semana siguiente.`)) return;
      S.cerradas[claveSes(c.semana, dia.id)] = 'saltada'; guardar(); ui.diaId = null; toast('Sesión saltada.'); render();
    },
    noSaltar: (d) => { const c = ctx(); delete S.cerradas[claveSes(c.semana, d.id)]; guardar(); ui.diaId = d.id; render(); },
    terminarSesion: (d) => {
      const c = ctx();
      if (!confirm('¿Terminar la sesión aquí? Lo que anotaste queda guardado y pasas a la siguiente.')) return;
      S.cerradas[claveSes(c.semana, d.id)] = 'hecha'; guardar(); ir('#/resumen');
    },
    listoResumen: () => { ui.diaId = null; ui.semana = null; ir('#/menu'); },
    abrirSesion: (d) => { ui.diaId = d.id || null; ui.semana = null; ir('#/hoy'); },
    novedadesOk: () => { S.versionVista = APP_VERSION; guardar(); render(); },
    altSel: (d) => { ui.altSel = d.v; render(); },
    altAplicar: (d) => {
      const id = d.id; const sel = ui.altSel || null; const enSesion = d.n != null && d.n !== '';
      const nombre = sel ? ALT[sel].nombre : EJ[id].ej.nombre;
      if (enSesion) { const c = ctx(); S.reemplazos.ses[claveEj(c.semana, c.dia.id, id)] = sel || ''; }
      if (d.modo === 'fijo') { if (sel) S.reemplazos.fijo[id] = sel; else delete S.reemplazos.fijo[id]; }
      guardar(); ui.altDe = null; ui.borrador = null;
      toast(d.modo === 'fijo' ? (sel ? `Listo: desde ahora haces ${minus(corto(nombre))}.` : 'Listo: vuelves al ejercicio original.') : `Listo: en esta sesión haces ${minus(corto(nombre))}.`);
      ir(enSesion ? `#/serie/${encodeURIComponent(id)}/${d.n}` : '#/reemplazos');
    },
    nivelSubir: () => {
      const n = Math.min(PLIO.niveles.length, S.plio.nivel + 1);
      S.plio.nivel = n; S.plio.max = Math.max(S.plio.max, n); S.plio.historial.push({ nivel: n, fecha: hoyISO() });
      guardar(); toast(`¡Nivel ${n} de saltos! Lo verás en tu próxima sesión de Potencia.`); render();
    },
    nivelPosponer: () => { S.plio.pospuesto = estadoPlio().sesiones; guardar(); toast('Sigues en tu nivel. Te lo vuelvo a ofrecer tras otra buena sesión.'); render(); },
    nivelUsar: (d) => {
      const n = Number(d.n); if (!(n >= 1 && n <= S.plio.max)) return;
      S.plio.nivel = n; S.plio.historial.push({ nivel: n, fecha: hoyISO() }); guardar(); toast(`Listo: saltos en nivel ${n}.`); render();
    },
    nivelBajar: () => { S.plio.nivel = Math.max(1, S.plio.nivel - 1); S.plio.historial.push({ nivel: S.plio.nivel, fecha: hoyISO() }); guardar(); toast(`Bajaste al nivel ${S.plio.nivel}. Cuando vuelvan a salir explosivos, subes otra vez.`); render(); },
    nivelSeguir: () => { S.plio.pospuestoBajar = estadoPlio().sesiones; guardar(); render(); },
    volverGuia: () => ir(ui.previo && ui.previo !== location.hash ? ui.previo : '#/menu'),
    kg: (d) => { const b = ui.borrador; if (!b) return; b.kg = Math.max(0, red((b.kg || 0) + Number(d.d))); render(); },
    reps: (d) => { const b = ui.borrador; if (!b) return; b.reps = Math.max(0, b.reps + Number(d.d)); render(); },
    sens: (d) => { if (ui.borrador) { ui.borrador.sens = d.v; render(); } },
    guardarSerie: (d) => guardarSerie(d.id, Number(d.n)),
    deshacer: (d) => {
      const r = registroDe(d.id, ctx()); if (!r || !r.series.length) return;
      const ult = r.series[r.series.length - 1];
      if (!confirm(`¿Borrar la serie ${ult.n} (${num(ult.kg)} kg × ${ult.reps})?`)) return;
      r.series.pop(); if (!r.series.length) S.registros.splice(S.registros.indexOf(r), 1);
      guardar(); ui.borrador = null; ir(`#/serie/${encodeURIComponent(d.id)}/${ult.n}`);
    },
    ajusteOk: () => { const dest = S.ajustePendiente?.destino || '#/hoy'; S.ajustePendiente = null; guardar(); ir(dest); },
    ajusteNo: () => {
      const a = S.ajustePendiente; const r = a && S.registros.find((x) => x.ejercicio_id === a.id && x.fecha === a.fecha);
      if (r) r.ignorar_ajuste = true;
      const dest = a?.destino || '#/hoy'; S.ajustePendiente = null; guardar(); toast('Listo: se mantiene el plan anterior.'); ir(dest);
    },
    tiempo: (d) => {
      const x = S.descanso; if (!x) return; const ms = Number(d.d) * 1000;
      if (x.pausa != null) x.pausa = Math.max(0, x.pausa + ms); else x.fin = Math.max(Date.now(), x.fin + ms);
      x.avisado = false; guardar(); tic();
    },
    pausa: () => {
      const x = S.descanso; if (!x) return;
      if (x.pausa != null) { x.fin = Date.now() + x.pausa; x.pausa = null; } else x.pausa = Math.max(0, x.fin - Date.now());
      guardar(); const b = document.getElementById('pausaBtn'); if (b) b.textContent = x.pausa != null ? 'Seguir' : 'Pausa'; tic();
    },
    listo: () => { const s = S.descanso?.sig; S.descanso = null; guardar(); ir(s ? `#/serie/${encodeURIComponent(s.id)}/${s.n}` : '#/hoy'); },
    progreso: (d) => { ui.progresoSel = d.id; render(); },
    copiar: () => copiar(textoClaude()),
    bajarJSON: () => descargar(`entreno-${hoyISO()}.json`, 'application/json', exportarJSON()),
    bajarCSV: () => descargar(`entreno-${hoyISO()}.csv`, 'text/csv', aCSV()),
    importar: () => document.getElementById('archivo')?.click(),
    borrarTodo: () => {
      if (!confirm('Se borrarán tus registros y ajustes de este celular. ¿Seguro? (Baja un respaldo antes.)')) return;
      S = nuevoEstado(); guardar(); ir('#/inicio');
    },
  };
  const cambios = {
    semanaInicio: (v) => { S.ajustes.semanaInicio = Number(v); },
    peso: (v) => { const p = Number(String(v).replace(',', '.')); if (p > 30 && p < 250) S.ajustes.peso = p; },
    modo: (v) => { S.ajustes.modo = v; },
    avisos: (v, el) => { S.ajustes.avisos = el.checked; },
    escalon: (v, el) => { const p = Number(String(v).replace(',', '.')); if (p > 0) S.ajustes.escalones[el.dataset.id] = p; },
  };

  $app.addEventListener('click', (e) => {
    const b = e.target.closest('[data-a]'); if (!b || b.disabled) return;
    const f = acciones[b.dataset.a]; if (f) { e.preventDefault(); f(b.dataset, b); }
  });
  $app.addEventListener('change', (e) => {
    const el = e.target;
    if (el.id === 'archivo' && el.files?.[0]) { importar(el.files[0]); el.value = ''; return; }
    const f = cambios[el.dataset?.c]; if (f) { f(el.value, el); guardar(); toast('Guardado.'); }
  });
  window.addEventListener('hashchange', render);
  document.addEventListener('visibilitychange', () => {
    if (document.visibilityState !== 'visible') return;
    // Al volver a la app, busca una versión nueva (como mucho cada 30 minutos).
    if (ui.sw && Date.now() - (ui.swRevisado || 0) > 30 * 60e3) { ui.swRevisado = Date.now(); ui.sw.update().catch(() => {}); }
    const r = ruta().nombre;
    if (r === 'descanso') tic(); else if (r === 'hoy' || r === 'menu') render();
    pantallaEncendida(r === 'serie' || r === 'descanso');
  });

  // ---------- Versión nueva ----------
  function avisoVersion() {
    if (document.getElementById('nuevaVersion')) return;
    const d = document.createElement('div');
    d.id = 'nuevaVersion'; d.className = 'version-nueva'; d.setAttribute('role', 'status');
    d.innerHTML = '<span><b>Hay una versión nueva de la app.</b> Tus datos se mantienen.</span><button class="chico" type="button">Actualizar</button>';
    d.querySelector('button').addEventListener('click', () => location.reload());
    document.body.appendChild(d);
  }

  // ---------- Arranque ----------
  async function arrancar() {
    try {
      const res = await fetch('/entreno/plan.json', { cache: 'no-cache' });
      PLAN = await res.json();
    } catch {
      $app.innerHTML = '<p class="cargando">No pude cargar el plan. Abre la app una vez con internet.</p>'; return;
    }
    indexar(); cargar(); render();
    if ('serviceWorker' in navigator) {
      // Si ya había una versión instalada y entra otra, se avisa para recargar.
      const habia = !!navigator.serviceWorker.controller;
      navigator.serviceWorker.addEventListener('controllerchange', () => { if (habia) avisoVersion(); });
      navigator.serviceWorker.register('/entreno/sw.js', { scope: '/entreno/' }).then((reg) => { ui.sw = reg; ui.swRevisado = Date.now(); }).catch(() => {});
    }
  }
  arrancar();

  // Solo para pruebas automáticas: expone el motor de cálculo sin tocar la interfaz.
  window.__entreno = { calcular: (id) => calcular(id), estado: () => S, plan: () => PLAN, semanaActual: () => semanaActual(), avisoVersion, ver: (id, w, d) => ver(id, w, d), estadoPlio: () => estadoPlio(), textoClaude: () => textoClaude() };
})();
