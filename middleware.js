// Puerta con clave para el espacio ITACA (/itaca). Corre en Vercel (Routing Middleware) antes de entregar cualquier
// página de /itaca.
// Dos claves, en variables de entorno, nunca en el código:
//   · ITACA_CLAVE: la de los alumnos. Abre todo /itaca menos la zona docente.
//   · ITACA_CLAVE_DOCENTE: la de Leo. Abre la zona docente (/itaca/docente) y también todo lo de los alumnos.
// Detalles: docs/itaca/TAREAS.md → "Cómo funciona la clave".

export const config = {
  matcher: ['/itaca', '/itaca/:path*'],
};

const COOKIE = 'itaca_acceso';
const COOKIE_DOCENTE = 'itaca_docente';
const DURACION = 60 * 60 * 24 * 120; // 120 días, en segundos
const ACCESO = '/itaca/acceso';
const ENTRAR = '/itaca/entrar';
const SALIR = '/itaca/salir';
const DOCENTE = '/itaca/docente';

const normalizar = (clave) => String(clave ?? '').trim().toLowerCase();
const esDocente = (ruta) => ruta === DOCENTE || ruta.startsWith(DOCENTE + '/');

// Firma derivada de la clave: cambiar la clave invalida todas las cookies anteriores.
// El contexto distingue la cookie de alumnos de la docente aunque alguien usara la misma clave en las dos.
async function firma(clave, contexto = 'itaca-acceso-v1') {
  const enc = new TextEncoder();
  const llave = await crypto.subtle.importKey('raw', enc.encode(normalizar(clave)), { name: 'HMAC', hash: 'SHA-256' }, false, ['sign']);
  const bytes = new Uint8Array(await crypto.subtle.sign('HMAC', llave, enc.encode(contexto)));
  return Array.from(bytes, (b) => b.toString(16).padStart(2, '0')).join('');
}
const firmaDocente = (clave) => firma(clave, 'itaca-docente-v1');

function iguales(a, b) {
  if (a.length !== b.length) return false;
  let dif = 0;
  for (let i = 0; i < a.length; i++) dif |= a.charCodeAt(i) ^ b.charCodeAt(i);
  return dif === 0;
}

function leerCookie(request, nombre) {
  const cabecera = request.headers.get('cookie') || '';
  for (const parte of cabecera.split(';')) {
    const [k, ...v] = parte.trim().split('=');
    if (k === nombre) return v.join('=');
  }
  return '';
}

// Solo se vuelve a rutas internas de /itaca: evita redirecciones a otros sitios.
function destinoSeguro(valor) {
  const v = String(valor || '');
  return /^\/itaca(\/[\w\-./]*)?$/.test(v) && !v.includes('..') && !v.startsWith(ACCESO) ? v : '/itaca';
}

function redirigir(url, cookies = []) {
  const headers = new Headers({ Location: url, 'Cache-Control': 'no-store' });
  for (const c of cookies) headers.append('Set-Cookie', c);
  return new Response(null, { status: 303, headers });
}

function cookie(nombre, valor, maxAge, seguro) {
  return `${nombre}=${valor}; Path=/itaca; Max-Age=${maxAge}; HttpOnly; SameSite=Lax${seguro ? '; Secure' : ''}`;
}

function cerrado(texto) {
  return new Response(texto, {
    status: 503,
    headers: { 'Content-Type': 'text/plain; charset=utf-8', 'Cache-Control': 'no-store' },
  });
}

export default async function middleware(request) {
  const url = new URL(request.url);
  const ruta = url.pathname.replace(/\.html$/, '').replace(/\/+$/, '') || '/';
  const seguro = url.protocol === 'https:';
  const clave = process.env.ITACA_CLAVE;
  const claveDocente = process.env.ITACA_CLAVE_DOCENTE;

  // La página de acceso siempre es visible.
  if (ruta === ACCESO) return;

  if (!clave) return cerrado('El espacio ITACA todavía no está configurado.');

  if (ruta === SALIR) {
    return redirigir(ACCESO, [cookie(COOKIE, '', 0, seguro), cookie(COOKIE_DOCENTE, '', 0, seguro)]);
  }

  if (ruta === ENTRAR) {
    if (request.method !== 'POST') return redirigir(ACCESO);
    const datos = await request.formData().catch(() => null);
    const escrita = datos?.get('clave');
    const volver = destinoSeguro(datos?.get('volver'));
    if (normalizar(escrita)) {
      // Se calculan las dos firmas siempre, para que el tiempo de respuesta no revele cuál coincidió.
      const [intento, correcta] = [await firma(escrita), await firma(clave)];
      const [intentoDoc, correctaDoc] = claveDocente ? [await firmaDocente(escrita), await firmaDocente(claveDocente)] : ['', 'x'];
      if (iguales(intentoDoc, correctaDoc)) {
        return redirigir(volver, [cookie(COOKIE_DOCENTE, correctaDoc, DURACION, seguro)]);
      }
      if (iguales(intento, correcta)) {
        // La clave de alumnos no abre la zona docente: se avisa en la página de acceso.
        if (esDocente(volver)) {
          return redirigir(`${ACCESO}?error=docente&volver=${encodeURIComponent(volver)}`, [cookie(COOKIE, correcta, DURACION, seguro)]);
        }
        return redirigir(volver, [cookie(COOKIE, correcta, DURACION, seguro)]);
      }
    }
    // Pausa breve para frenar los intentos a ciegas.
    await new Promise((r) => setTimeout(r, 600));
    return redirigir(`${ACCESO}?error=1&volver=${encodeURIComponent(volver)}`);
  }

  const conDocente = claveDocente ? iguales(leerCookie(request, COOKIE_DOCENTE), await firmaDocente(claveDocente)) : false;

  if (esDocente(ruta)) {
    // Sin la variable configurada, la zona docente queda cerrada: no se abre con ninguna clave.
    if (!claveDocente) return cerrado('La zona docente todavía no está configurada.');
    if (conDocente) return;
    return redirigir(`${ACCESO}?volver=${encodeURIComponent(destinoSeguro(ruta))}`);
  }

  if (conDocente || iguales(leerCookie(request, COOKIE), await firma(clave))) return; // con acceso: sigue a la página

  return redirigir(`${ACCESO}?volver=${encodeURIComponent(destinoSeguro(ruta))}`);
}
