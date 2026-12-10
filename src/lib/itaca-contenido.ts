// Lector común del contenido de los laboratorios Ítaca.
// Lee docs/itaca/contenido/NN-*.md (el formato de bloques de docs/itaca/contenido/01-equivalencia.md) y lo convierte en
// HTML simple, sin estilos en línea (CSP). Cada bloque ":::tipo Título" pasa a <section class="il-bloque il-bloque--tipo">,
// para que el diseño se haga después en Claude Design sin tocar el contenido.
// Así, para que un laboratorio aparezca en la web basta con que su .md esté en main.

const archivos = import.meta.glob('../../docs/itaca/contenido/*.md', {
  query: '?raw',
  import: 'default',
  eager: true,
}) as Record<string, string>;

/** Bloques que solo ve el docente (nunca la versión del alumno). */
export const BLOQUES_DOCENTE = new Set(['nota-desarrollo', 'guion']);

export interface Bloque {
  tipo: string; // "" para texto suelto fuera de un bloque
  titulo: string;
  cuerpo: string; // markdown
}

export interface PaginaContenido {
  /** 0 = portada, 1 a 5 = páginas del laboratorio */
  indice: number;
  titulo: string;
  bloques: Bloque[];
}

export interface ContenidoLab {
  numero: string;
  archivo: string;
  paginas: PaginaContenido[];
}

const cache = new Map<string, ContenidoLab | null>();

/** Contenido de un laboratorio por su número ("06"), o null si todavía no tiene archivo. */
export function contenidoLab(numero: string): ContenidoLab | null {
  if (cache.has(numero)) return cache.get(numero)!;
  const entrada = Object.entries(archivos).find(([ruta]) => ruta.split('/').pop()!.startsWith(`${numero}-`));
  const resultado = entrada ? parsear(numero, entrada[0].split('/').pop()!, entrada[1]) : null;
  cache.set(numero, resultado);
  return resultado;
}

/** Página 1 a 5 (o 0, portada) de un laboratorio. */
export function paginaContenido(numero: string, indice: number): PaginaContenido | null {
  return contenidoLab(numero)?.paginas.find((p) => p.indice === indice) ?? null;
}

function parsear(numero: string, archivo: string, md: string): ContenidoLab {
  const lineas = md.replace(/\r\n/g, '\n').split('\n');
  const paginas: PaginaContenido[] = [];
  let actual: { indice: number; titulo: string; lineas: string[] } | null = null;
  const cerrar = () => {
    if (actual) paginas.push({ indice: actual.indice, titulo: actual.titulo, bloques: dividirBloques(actual.lineas) });
  };
  for (const linea of lineas) {
    const h2 = /^## (?!#)(.*)$/.exec(linea);
    if (h2) {
      cerrar();
      const titulo = h2[1].trim();
      const num = /^(\d)\s*·\s*(.*)$/.exec(titulo);
      if (num) actual = { indice: Number(num[1]), titulo: num[2].replace(/\s*\((en clase|después de clase)\)\s*$/i, ''), lineas: [] };
      else if (/^portada/i.test(titulo)) actual = { indice: 0, titulo, lineas: [] };
      else actual = null; // "Bloques de contenido usados" y notas iniciales: no se publican
      continue;
    }
    if (actual) actual.lineas.push(linea);
  }
  cerrar();
  return { numero, archivo, paginas };
}

function dividirBloques(lineas: string[]): Bloque[] {
  const bloques: Bloque[] = [];
  let suelto: string[] = [];
  let dentro: { tipo: string; titulo: string; lineas: string[] } | null = null;
  const vaciarSuelto = () => {
    const texto = suelto.join('\n').trim();
    if (texto && texto !== '---') bloques.push({ tipo: '', titulo: '', cuerpo: texto });
    suelto = [];
  };
  for (const linea of lineas) {
    if (dentro) {
      if (/^:::\s*$/.test(linea)) {
        bloques.push({ tipo: dentro.tipo, titulo: dentro.titulo, cuerpo: dentro.lineas.join('\n').trim() });
        dentro = null;
      } else dentro.lineas.push(linea);
      continue;
    }
    const apertura = /^:::([a-z][a-z-]*)\s*(.*)$/.exec(linea);
    if (apertura) {
      vaciarSuelto();
      dentro = { tipo: apertura[1], titulo: apertura[2].trim(), lineas: [] };
    } else suelto.push(linea);
  }
  if (dentro) bloques.push({ tipo: dentro.tipo, titulo: dentro.titulo, cuerpo: dentro.lineas.join('\n').trim() });
  vaciarSuelto();
  return bloques;
}

// ---------- Markdown mínimo (lo que usan los archivos de contenido) ----------

const escapar = (s: string) =>
  s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');

function enLinea(texto: string): string {
  let s = escapar(texto);
  const codigos: string[] = [];
  s = s.replace(/`([^`]+)`/g, (_, c) => `\u0000${codigos.push(`<code>${c}</code>`) - 1}\u0000`);
  s = s.replace(/\[([^\]]+)\]\(([^)\s]+)\)/g, (_, t, url) => {
    // Los enlaces a otros .md del repositorio no existen en la web: quedan como texto.
    if (/\.md(#.*)?$/.test(url) || !/^(https?:|\/|#)/.test(url)) return t;
    const externo = /^https?:/.test(url);
    return `<a href="${url}"${externo ? ' rel="noopener" target="_blank"' : ''}>${t}</a>`;
  });
  s = s.replace(/(^|[\s(])(https?:\/\/[^\s<)]+)/g, '$1<a href="$2" rel="noopener" target="_blank">$2</a>');
  s = s.replace(/\*\*(.+?)\*\*/g, '<strong>$1</strong>');
  s = s.replace(/(^|[^*\w])\*(?!\s)(.+?)\*(?!\w)/g, '$1<em>$2</em>');
  s = s.replace(/\u0000(\d+)\u0000/g, (_, i) => codigos[Number(i)]);
  return s;
}

/** Convierte el markdown de un bloque en HTML. */
export function mdAHtml(md: string): string {
  const lineas = md.split('\n');
  const html: string[] = [];
  let i = 0;
  const esTabla = (l: string) => /^\s*\|.*\|\s*$/.test(l);
  const esLista = (l: string) => /^(\s*)([-*]|\d+[.)])\s+/.exec(l);
  while (i < lineas.length) {
    const l = lineas[i];
    if (!l.trim() || /^---+\s*$/.test(l.trim())) { i++; continue; }
    const h = /^(#{1,6})\s+(.*)$/.exec(l);
    if (h) {
      const nivel = Math.min(6, Math.max(3, h[1].length));
      html.push(`<h${nivel}>${enLinea(h[2])}</h${nivel}>`);
      i++;
      continue;
    }
    if (esTabla(l)) {
      const filas: string[][] = [];
      while (i < lineas.length && esTabla(lineas[i])) {
        const celdas = lineas[i].trim().replace(/^\||\|$/g, '').split('|').map((c) => c.trim());
        if (!celdas.every((c) => /^:?-{2,}:?$/.test(c))) filas.push(celdas);
        i++;
      }
      const [cab, ...cuerpo] = filas;
      html.push(
        '<div class="il-tabla"><table>' +
          (cab ? `<thead><tr>${cab.map((c) => `<th>${enLinea(c)}</th>`).join('')}</tr></thead>` : '') +
          `<tbody>${cuerpo.map((f) => `<tr>${f.map((c) => `<td>${enLinea(c)}</td>`).join('')}</tr>`).join('')}</tbody>` +
          '</table></div>',
      );
      continue;
    }
    if (/^\s*>/.test(l)) {
      const citas: string[] = [];
      while (i < lineas.length && /^\s*>/.test(lineas[i])) citas.push(lineas[i++].replace(/^\s*>\s?/, ''));
      html.push(`<blockquote>${mdAHtml(citas.join('\n'))}</blockquote>`);
      continue;
    }
    if (esLista(l)) {
      const ordenada = /^\s*\d+[.)]/.test(l);
      const items: string[] = [];
      while (i < lineas.length) {
        const m = esLista(lineas[i]);
        if (m && m[1].length <= 1) {
          items.push(lineas[i].replace(/^\s*([-*]|\d+[.)])\s+/, ''));
          i++;
        } else if (lineas[i].trim() && /^\s+/.test(lineas[i]) && items.length) {
          // continuación o sublista sangrada
          items[items.length - 1] += '\n' + lineas[i].replace(/^\s{2,3}/, '');
          i++;
        } else break;
      }
      const tag = ordenada ? 'ol' : 'ul';
      html.push(
        `<${tag}>${items
          .map((it) => {
            const [primera, ...resto] = it.split('\n');
            const sub = resto.length && resto.some((r) => esLista(r)) ? mdAHtml(resto.join('\n')) : resto.length ? ' ' + enLinea(resto.join(' ')) : '';
            return `<li>${enLinea(primera)}${sub}</li>`;
          })
          .join('')}</${tag}>`,
      );
      continue;
    }
    // párrafo: líneas seguidas hasta una vacía o un elemento de otro tipo
    const parrafo: string[] = [];
    while (i < lineas.length && lineas[i].trim() && !esTabla(lineas[i]) && !esLista(lineas[i]) && !/^#{1,6}\s/.test(lineas[i]) && !/^\s*>/.test(lineas[i])) {
      parrafo.push(lineas[i].trim());
      i++;
    }
    // Las líneas que empiezan con **Algo:** se separan (Qué se ve:, Nota para Leo:, Respuesta:)
    const grupos: string[][] = [];
    for (const p of parrafo) {
      if (!grupos.length || /^\*\*[^*]+:\*\*/.test(p)) grupos.push([p]);
      else grupos[grupos.length - 1].push(p);
    }
    for (const g of grupos) {
      const texto = g.join(' ');
      const nota = /^\*\*(Nota para Leo|Nota|Para qué|Patrón esperado):\*\*/.test(texto);
      html.push(`<p${nota ? ' class="il-nota-docente"' : ''}>${enLinea(texto)}</p>`);
    }
  }
  return html.join('\n');
}

/** HTML de un bloque, con su envoltorio. */
export function bloqueAHtml(b: Bloque): string {
  if (!b.tipo) return `<div class="il-bloque il-bloque--texto">${mdAHtml(b.cuerpo)}</div>`;
  const titulo = b.titulo ? `<p class="il-bloque__titulo">${enLinea(b.titulo)}</p>` : '';
  return `<section class="il-bloque il-bloque--${b.tipo}" data-bloque="${b.tipo}">${titulo}<div class="il-bloque__cuerpo">${mdAHtml(b.cuerpo)}</div></section>`;
}

/** Diapositivas del modo presentación genérico: una por ":::fase Paso N", con las consignas y cifras que la siguen. */
export interface Diapositiva {
  numero: number;
  titulo: string;
  cuerpoHtml: string; // lo que se proyecta
  notasHtml: string; // notas para Leo (panel N)
  extrasHtml: string; // consignas y cifras que acompañan al paso
}

export function diapositivas(numero: string): Diapositiva[] {
  const pagina = paginaContenido(numero, 1);
  if (!pagina) return [];
  const lista: Diapositiva[] = [];
  for (const b of pagina.bloques) {
    if (b.tipo === 'fase') {
      const m = /^Paso\s+(\d+)\s*·\s*(.*)$/.exec(b.titulo);
      if (!m) continue;
      const parrafos = mdAHtml(b.cuerpo);
      // Las notas para el docente van al panel lateral; el resto se proyecta.
      const notas: string[] = [];
      const cuerpo = parrafos
        .split('\n')
        .filter((linea) => {
          if (linea.startsWith('<p class="il-nota-docente">')) {
            notas.push(linea);
            return false;
          }
          return true;
        })
        .join('\n');
      lista.push({ numero: Number(m[1]), titulo: m[2], cuerpoHtml: cuerpo, notasHtml: notas.join('\n'), extrasHtml: '' });
    } else if ((b.tipo === 'consigna' || b.tipo === 'cifra') && lista.length) {
      lista[lista.length - 1].extrasHtml += bloqueAHtml(b);
    }
  }
  return lista;
}
