// Acceso a /matrix-leo: un solo código, en la variable de entorno MATRIX_CLAVE (nunca en el código).
// Lo usan la puerta (middleware.js) y el traductor (api/matrix-traducir.js).

export const COOKIE_MATRIX = 'matrix_acceso';

// «Aburrido 0», «aburrido0» y «ABURRIDO 0» valen lo mismo.
export const normalizarMatrix = (clave) => String(clave ?? '').replace(/\s+/g, '').toLowerCase();

export async function firmaMatrix(clave) {
  const enc = new TextEncoder();
  const llave = await crypto.subtle.importKey('raw', enc.encode(normalizarMatrix(clave)), { name: 'HMAC', hash: 'SHA-256' }, false, ['sign']);
  const bytes = new Uint8Array(await crypto.subtle.sign('HMAC', llave, enc.encode('matrix-leo-v1')));
  return Array.from(bytes, (b) => b.toString(16).padStart(2, '0')).join('');
}

export function iguales(a, b) {
  if (a.length !== b.length) return false;
  let dif = 0;
  for (let i = 0; i < a.length; i++) dif |= a.charCodeAt(i) ^ b.charCodeAt(i);
  return dif === 0;
}

export function leerCookie(request, nombre) {
  for (const parte of (request.headers.get('cookie') || '').split(';')) {
    const [k, ...v] = parte.trim().split('=');
    if (k === nombre) return v.join('=');
  }
  return '';
}

export async function tieneAcceso(request) {
  const clave = process.env.MATRIX_CLAVE;
  if (!clave) return false;
  return iguales(leerCookie(request, COOKIE_MATRIX), await firmaMatrix(clave));
}
