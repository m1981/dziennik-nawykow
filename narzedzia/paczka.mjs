// Składa paczkę: pliki z katalogu strona/ bez zmian, a obok nich wersja.json (plan, rozdz. 5, kryterium 3).
import { execFileSync } from 'node:child_process';
import { createHash } from 'node:crypto';
import { cpSync, existsSync, mkdirSync, readdirSync, readFileSync, writeFileSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { pathToFileURL } from 'node:url';

export const PLIK_WERSJI = 'wersja.json';
const sha256 = (dane) => createHash('sha256').update(dane).digest('hex');

/** Ścieżki plików w stałej kolejności, niezależnej od systemu. */
export function listaPlikow(katalog) {
  return readdirSync(katalog, { recursive: true, withFileTypes: true })
    .filter((p) => !p.isDirectory())
    .map((p) => {
      const sciezka = join(p.parentPath, p.name).slice(join(katalog, '/').length).replaceAll('\\', '/');
      if (!p.isFile()) throw new Error(`${sciezka}: dowiązania nie wchodzą do paczki`);
      return sciezka;
    })
    .sort((a, b) => (a < b ? -1 : 1));
}

/** Skrót paczki to SHA-256 listy „skrót pliku, ścieżka”. Plik wersji do niego nie wchodzi. */
export function skrotPaczki(sciezki, czytaj) {
  return sha256(sciezki.filter((s) => s !== PLIK_WERSJI).map((s) => `${sha256(czytaj(s))}  ${s}\n`).join(''));
}

export function zloz({ zrodlo, cel, commit, rodzaj }) {
  if (!/^[0-9a-f]{40}$/.test(commit)) throw new Error('commit musi mieć 40 znaków');
  if (!['kandydat', 'wydanie'].includes(rodzaj)) throw new Error('rodzaj to „kandydat” albo „wydanie”');
  if (existsSync(cel)) throw new Error(`${cel} już istnieje: paczka powstaje zawsze w pustym miejscu`);
  const pliki = listaPlikow(zrodlo);
  if (!pliki.includes('index.html')) throw new Error('brak index.html');
  if (pliki.includes(PLIK_WERSJI)) throw new Error(`${PLIK_WERSJI} powstaje przy składaniu, nie w źródłach`);
  // Publikacja stron pomija takie pliki, więc pod adresem byłoby co innego niż w paczce.
  const ukryty = pliki.find((s) => s.split('/').some((c) => c.startsWith('.')));
  if (ukryty) throw new Error(`${ukryty}: pliki z kropką na początku nie są publikowane`);
  for (const s of pliki) {
    mkdirSync(dirname(join(cel, s)), { recursive: true });
    cpSync(join(zrodlo, s), join(cel, s));
  }
  const czytaj = (s) => readFileSync(join(cel, s));
  // `./` to ta sama strona pod adresem katalogu; przeglądarka trzyma ją osobno (ARCH-001, reguła 8).
  const skroty = Object.fromEntries([['./', 'index.html'], ...pliki.map((s) => [s, s])].map(([adres, s]) => [adres, sha256(czytaj(s))]));
  const wersja = { commit, paczka: skrotPaczki(pliki, czytaj), rodzaj, pliki: skroty };
  writeFileSync(join(cel, PLIK_WERSJI), `${JSON.stringify(wersja, null, 1)}\n`);
  return wersja;
}

if (import.meta.url === pathToFileURL(process.argv[1] ?? '').href) {
  const git = (...a) => execFileSync('git', a, { encoding: 'utf8' }).trim();
  // Niezapisana zmiana dałaby paczkę, której nie ma w commicie podanym na stronie.
  if (git('status', '--porcelain', '--ignored', '--', 'strona')) throw new Error('strona/ ma zmiany poza commitem');
  const w = zloz({ zrodlo: 'strona', cel: 'paczka', commit: git('rev-parse', 'HEAD'), rodzaj: process.argv[2] ?? 'kandydat' });
  console.log(`commit ${w.commit}\npaczka ${w.paczka}\nadresów ${Object.keys(w.pliki).length}, rodzaj: ${w.rodzaj}`);
}
