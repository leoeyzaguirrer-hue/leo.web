// Sirve la carpeta dist/ con las mismas cabeceras de seguridad de vercel.json,
// para probar en local que la política (CSP) no bloquea nada.
// Uso: npm run build && node scripts/preview-secure.mjs
import http from 'node:http';
import fs from 'node:fs';
import path from 'node:path';
import { Readable } from 'node:stream';
import middleware, { config as middlewareConfig } from '../middleware.js';
import { POST as traducir } from '../api/matrix-traducir.js';

// La puerta del espacio ITACA (middleware.js) también corre aquí, como en Vercel.
process.env.ITACA_CLAVE ||= 'prueba-local';
process.env.ITACA_CLAVE_DOCENTE ||= 'prueba-docente';
process.env.MATRIX_CLAVE ||= 'prueba-matrix';
const protegido = (url) => middlewareConfig.matcher.some((m) => url === m || (m.endsWith('/:path*') && url.startsWith(m.slice(0, -7) + '/')));

const root = path.resolve('dist');
const port = Number(process.env.PORT) || 4322;
const vercel = JSON.parse(fs.readFileSync('vercel.json', 'utf8'));
const securityHeaders = vercel.headers[0].headers.filter(
  // HSTS y upgrade-insecure-requests solo tienen sentido con HTTPS.
  (h) => h.key !== 'Strict-Transport-Security',
);
const types = {
  '.html': 'text/html; charset=utf-8', '.css': 'text/css; charset=utf-8', '.js': 'text/javascript; charset=utf-8',
  '.svg': 'image/svg+xml', '.png': 'image/png', '.jpg': 'image/jpeg', '.webp': 'image/webp',
  '.woff2': 'font/woff2', '.xml': 'application/xml; charset=utf-8', '.txt': 'text/plain; charset=utf-8',
};

http
  .createServer(async (req, res) => {
    const url = decodeURIComponent(new URL(req.url, 'http://localhost').pathname);
    // Traductor de la Matrix: con AI_GATEWAY_API_KEY traduce de verdad; sin ella, responde un texto de prueba.
    if (url === '/api/matrix-traducir') {
      const peticion = new Request(new URL(req.url, `http://localhost:${port}`), { method: req.method, headers: req.headers, body: Readable.toWeb(req), duplex: 'half' });
      const copia = peticion.clone();
      let respuesta = await traducir(peticion);
      if (respuesta.status === 503) {
        const { texto, campo } = await copia.json();
        respuesta = Response.json(campo === 'loop' ? { es: texto, opciones: [`${texto}-ing`, 'Turtling', 'Rabbit-holing'] } : { es: texto, en: `[EN] ${texto}` });
      }
      res.writeHead(respuesta.status, Object.fromEntries(respuesta.headers));
      res.end(Buffer.from(await respuesta.arrayBuffer()));
      return;
    }
    if (protegido(url)) {
      const body = req.method === 'POST' ? Readable.toWeb(req) : undefined;
      const peticion = new Request(new URL(req.url, `http://localhost:${port}`), { method: req.method, headers: req.headers, body, duplex: 'half' });
      const respuesta = await middleware(peticion);
      if (respuesta) {
        // Set-Cookie puede venir repetida (al salir se borran las dos cookies): se envía cada una.
        const cabeceras = Object.fromEntries([...respuesta.headers].filter(([k]) => k !== 'set-cookie'));
        const cookies = respuesta.headers.getSetCookie();
        if (cookies.length) cabeceras['Set-Cookie'] = cookies;
        res.writeHead(respuesta.status, cabeceras);
        res.end(Buffer.from(await respuesta.arrayBuffer()));
        return;
      }
    }
    const candidates = [url, url + '.html', path.join(url, 'index.html')];
    let file = candidates.map((c) => path.join(root, c)).find((f) => f.startsWith(root) && fs.existsSync(f) && fs.statSync(f).isFile());
    let status = 200;
    if (!file) { file = path.join(root, '404.html'); status = 404; }
    for (const h of securityHeaders) {
      res.setHeader(h.key, h.key === 'Content-Security-Policy' ? h.value.replace('; upgrade-insecure-requests', '') : h.value);
    }
    res.writeHead(status, { 'Content-Type': types[path.extname(file)] || 'application/octet-stream' });
    fs.createReadStream(file).pipe(res);
  })
  .listen(port, () => console.log(`Vista previa segura en http://localhost:${port} · clave ITACA: ${process.env.ITACA_CLAVE} · clave docente: ${process.env.ITACA_CLAVE_DOCENTE}`));
