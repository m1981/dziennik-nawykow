// Pobiera paczkę spod adresu i porównuje ją z tą, która przeszła testy (plan, rozdz. 5, kryterium 5).
import { readFileSync } from 'node:fs';
import { join } from 'node:path';
import { setTimeout as czekaj } from 'node:timers/promises';
import { pathToFileURL } from 'node:url';
import { PLIK_WERSJI, listaPlikow, skrotPaczki } from './paczka.mjs';

/** Zwraca listę różnic; pusta znaczy, że pod adresem jest dokładnie ta paczka. */
export async function roznice(adres, katalog) {
  const wynik = [];
  const pobrane = new Map();
  const pobierz = async (sciezka) => {
    const o = await fetch(new URL(sciezka, adres), { cache: 'no-store' });
    if (o.status !== 200) throw new Error(`odpowiedź ${o.status}`);
    return Buffer.from(await o.arrayBuffer());
  };
  const porownaj = async (nazwa, sciezka) => {
    try {
      const dane = await pobierz(sciezka);
      if (!dane.equals(readFileSync(join(katalog, nazwa)))) wynik.push(`${sciezka || '(adres strony)'}: inna treść`);
      return dane;
    } catch (e) {
      wynik.push(`${sciezka || '(adres strony)'}: ${e.message}`);
      return Buffer.alloc(0);
    }
  };
  const pliki = listaPlikow(katalog);
  for (const s of pliki) pobrane.set(s, await porownaj(s, s));
  await porownaj('index.html', '');
  const oczekiwany = JSON.parse(readFileSync(join(katalog, PLIK_WERSJI), 'utf8')).paczka;
  if (skrotPaczki(pliki, (s) => pobrane.get(s)) !== oczekiwany) wynik.push('skrót paczki policzony spod adresu jest inny');
  return wynik;
}

/** Ile sekund przeglądarka może trzymać pliki spod adresu. Bez jawnego czasu nie wiadomo, kiedy stare kopie znikną. */
export async function waznosc(adres, katalog) {
  const czasy = await Promise.all(['', ...listaPlikow(katalog)].map(async (s) => {
    const naglowek = (await fetch(new URL(s, adres), { method: 'HEAD', cache: 'no-store' })).headers.get('cache-control');
    const czas = /(?:^|[\s,])max-age=(\d+)/.exec(naglowek ?? '');
    if (!czas) throw new Error(`${s || '(adres strony)'}: adres nie podaje, jak długo ważna jest kopia (${naglowek})`);
    return Number(czas[1]);
  }));
  return Math.max(...czasy);
}

if (import.meta.url === pathToFileURL(process.argv[1] ?? '').href) {
  const [adres, katalog] = process.argv.slice(2);
  if (!adres?.endsWith('/') || !katalog) throw new Error('użycie: sprawdz-adres.mjs https://…/podglad/ katalog-paczki');
  let r;
  // Usługa stron oddaje starą treść jeszcze do 10 minut po publikacji.
  for (let i = 0; i < 45; i += 1) {
    r = await roznice(adres, katalog);
    if (!r.length) break;
    console.log(`próba ${i + 1}: ${r[0]}`);
    await czekaj(15_000);
  }
  if (r.length) { console.error(`NIEZGODNE:\n${r.join('\n')}`); process.exit(1); }
  // Dopiero teraz ponowne otwarcie adresu daje całą nową wersję (ARCH-001, reguła 8; próba P-15).
  const sekundy = await waznosc(adres, katalog) + 30;
  if (sekundy > 900) throw new Error(`kopie są ważne ${sekundy} s: to dłużej, niż zakłada ARCH-001`);
  console.log(`paczka jest pod adresem; czekam ${sekundy} s, aż wygasną stare kopie`);
  await czekaj(sekundy * 1000);
  r = await roznice(adres, katalog);
  if (r.length) { console.error(`NIEZGODNE po odczekaniu:\n${r.join('\n')}`); process.exit(1); }
  console.log(`ZGODNE: ${adres}\n${readFileSync(join(katalog, PLIK_WERSJI), 'utf8')}`);
}
