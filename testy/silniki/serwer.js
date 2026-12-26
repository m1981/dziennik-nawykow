import http from 'node:http';

/** Serwer próbny: pliki z obiektu {ścieżka: [typ, treść]}, opcjonalnie z pamięcią podręczną jak na stronach GitHuba. */
export async function serwer(pliki, naglowki = () => ({ 'Cache-Control': 'no-store' })) {
  const s = http.createServer((q, o) => {
    const sciezka = q.url.split('?')[0];
    const plik = pliki[sciezka];
    if (!plik) return o.writeHead(404).end();
    o.writeHead(200, { 'Content-Type': `${plik[0]}; charset=utf-8`, ...naglowki(sciezka) }).end(plik[1]);
  });
  await new Promise((k) => s.listen(0, '127.0.0.1', k));
  return { adres: `http://localhost:${s.address().port}/dziennik-nawykow`, stop: () => new Promise((k) => { s.closeAllConnections(); s.close(k); }) };
}
