// Pobiera paczkę spod adresu i porównuje ją z tą, która przeszła testy (plan, rozdz. 5, kryterium 5).
import { readFileSync } from 'node:fs';
import { join } from 'node:path';
import { setTimeout as odczekaj } from 'node:timers/promises';
import { pathToFileURL } from 'node:url';
import { PLIK_WERSJI, listaPlikow, skrotPaczki } from './paczka.mjs';

/** Zwraca listę różnic; pusta znaczy, że pod adresem jest dokładnie ta paczka. */
export async function roznice(adres, katalog) {
  const wynik = [];
  const pobrane = new Map();
  const pobierz = async (sciezka) => {
    // Zwykła prośba, jak z przeglądarki: `no-store` mogłoby ominąć pamięć usługi stron i pokazać co innego niż telefon.
    const o = await fetch(new URL(sciezka, adres));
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
    const naglowek = (await fetch(new URL(s, adres))).headers.get('cache-control');
    const czas = /(?:^|[\s,])max-age=(\d+)/.exec(naglowek ?? '');
    if (!czas) throw new Error(`${s || '(adres strony)'}: adres nie podaje, jak długo ważna jest kopia (${naglowek})`);
    return Number(czas[1]);
  }));
  return Math.max(...czasy);
}

/**
 * Kończy się dopiero wtedy, gdy paczka była pod adresem bez przerwy tak długo, że wygasły wszystkie stare kopie
 * (ARCH-001, reguła 8; próba P-15). Każda niezgodność po drodze zaczyna liczenie od nowa.
 */
export async function potwierdz({ porownaj, ileWazne, czekaj, pisz = () => {}, co = 30, limit = 1320 }) {
  let zgodneOd = null;
  for (let czas = 0; czas <= limit; czas += co) {
    const r = await porownaj();
    if (r.length) {
      zgodneOd = null;
      pisz(`${czas} s: ${r.join('; ')}`);
    } else {
      const wazne = await ileWazne();
      if (wazne > 600) throw new Error(`kopie są ważne ${wazne} s, a ARCH-001 zakłada najwyżej 600`);
      if (zgodneOd === null) pisz(`${czas} s: paczka jest pod adresem, stare kopie są ważne jeszcze najwyżej ${wazne} s`);
      zgodneOd ??= czas;
      if (czas - zgodneOd >= wazne + co) return czas;
    }
    await czekaj(co);
  }
  throw new Error(`NIEZGODNE: przez ${limit} s paczka nie była pod adresem wystarczająco długo bez przerwy`);
}

if (import.meta.url === pathToFileURL(process.argv[1] ?? '').href) {
  const [adres, katalog] = process.argv.slice(2);
  if (!adres?.endsWith('/') || !katalog) throw new Error('użycie: sprawdz-adres.mjs https://…/podglad/ katalog-paczki');
  const czas = await potwierdz({
    porownaj: () => roznice(adres, katalog),
    ileWazne: () => waznosc(adres, katalog),
    czekaj: (s) => odczekaj(s * 1000),
    pisz: console.log,
  });
  console.log(`ZGODNE po ${czas} s: ${adres}\n${readFileSync(join(katalog, PLIK_WERSJI), 'utf8')}`);
}
