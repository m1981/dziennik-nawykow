import { existsSync, readFileSync, statSync } from 'node:fs';
import http from 'node:http';
import { extname, join } from 'node:path';

const TYPY = { '.html': 'text/html', '.js': 'text/javascript', '.css': 'text/css', '.json': 'application/json' };

/** Podaje katalogi pod adresami jak na stronach GitHuba, np. {podglad: 'paczka'} → /dziennik-nawykow/podglad/. */
export async function serwerKatalogow(katalogi, pamiec = () => 'max-age=600') {
  const s = http.createServer((q, o) => {
    const [, , k, ...reszta] = decodeURIComponent(q.url.split('?')[0]).split('/');
    const plik = katalogi[k] && join(katalogi[k], reszta.join('/') || 'index.html');
    if (!plik || !existsSync(plik) || !statSync(plik).isFile()) return o.writeHead(404).end();
    o.writeHead(200, { 'Content-Type': `${TYPY[extname(plik)] ?? 'application/octet-stream'}; charset=utf-8`, 'Cache-Control': pamiec(plik, q) }).end(readFileSync(plik));
  });
  await new Promise((k) => s.listen(0, '127.0.0.1', k));
  return { adres: `http://localhost:${s.address().port}/dziennik-nawykow`, stop: () => new Promise((k) => { s.closeAllConnections(); s.close(k); }) };
}
