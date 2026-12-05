// Puerta con clave para el espacio de alumnos del Máster ITACA (/itaca).
// Corre en Vercel (Routing Middleware) antes de entregar cualquier página de /itaca.
// La clave vive en la variable de entorno ITACA_CLAVE, nunca en el código.
// Detalles: docs/itaca/TAREAS.md → "Cómo funciona la clave".

export const config = {
  matcher: ['/itaca', '/itaca/:path*'],
};

const COOKIE = 'itaca_acceso';
const DURACION = 60 * 60 * 24 * 120; // 120 días, en segundos
const ACCESO = '/itaca/acceso';
const ENTRAR = '/itaca/entrar';
const SALIR = '/itaca/salir';

const normalizar = (clave) => String(clave ?? '').trim().toLowerCase();

// Firma derivada de la clave: cambiar la clave invalida todas las cookies anteriores.
async function firma(clave) {
  const enc = new TextEncoder();
  const llave = await crypto.subtle.importKey('raw', enc.encode(normalizar(clave)), { name: 'HMAC', hash: 'SHA-256' }, false, ['sign']);
  const bytes = new Uint8Array(await crypto.subtle.sign('HMAC', llave, enc.encode('itaca-acceso-v1')));
  return Array.from(bytes, (b) => b.toString(16).padStart(2, '0')).join('');
}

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

function redirigir(url, extra = {}) {
  return new Response(null, {
    status: 303,
    headers: { Location: url, 'Cache-Control': 'no-store', ...extra },
  });
}

function cookie(valor, maxAge, seguro) {
  return `${COOKIE}=${valor}; Path=/itaca; Max-Age=${maxAge}; HttpOnly; SameSite=Lax${seguro ? '; Secure' : ''}`;
}

export default async function middleware(request) {
  const url = new URL(request.url);
  const ruta = url.pathname.replace(/\.html$/, '').replace(/\/+$/, '') || '/';
  const seguro = url.protocol === 'https:';
  const clave = process.env.ITACA_CLAVE;

  // La página de acceso siempre es visible.
  if (ruta === ACCESO) return;

  if (!clave) {
    return new Response('El espacio ITACA todavía no está configurado.', {
      status: 503,
      headers: { 'Content-Type': 'text/plain; charset=utf-8', 'Cache-Control': 'no-store' },
    });
  }

  if (ruta === SALIR) {
    return redirigir(ACCESO, { 'Set-Cookie': cookie('', 0, seguro) });
  }

  if (ruta === ENTRAR) {
    if (request.method !== 'POST') return redirigir(ACCESO);
    const datos = await request.formData().catch(() => null);
    const volver = destinoSeguro(datos?.get('volver'));
    const intento = await firma(datos?.get('clave'));
    const correcta = await firma(clave);
    if (normalizar(datos?.get('clave')) && iguales(intento, correcta)) {
      return redirigir(volver, { 'Set-Cookie': cookie(correcta, DURACION, seguro) });
    }
    // Pausa breve para frenar los intentos a ciegas.
    await new Promise((r) => setTimeout(r, 600));
    return redirigir(`${ACCESO}?error=1&volver=${encodeURIComponent(volver)}`);
  }

  if (iguales(leerCookie(request, COOKIE), await firma(clave))) return; // con acceso: sigue a la página

  return redirigir(`${ACCESO}?volver=${encodeURIComponent(destinoSeguro(ruta))}`);
}
