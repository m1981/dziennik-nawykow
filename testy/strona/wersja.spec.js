// REQ-008 i reguła 8 z ARCH-001 na prawdziwej paczce, w obu silnikach.
import { createHash } from 'node:crypto';
import { readdirSync, readFileSync } from 'node:fs';
import http from 'node:http';
import { extname, join } from 'node:path';
import { expect, test } from '@playwright/test';

const TYPY = { '.html': 'text/html', '.js': 'text/javascript', '.css': 'text/css', '.json': 'application/json' };
const sha = (x) => createHash('sha256').update(x).digest('hex');
const WZOR = Object.fromEntries(readdirSync('paczka', { recursive: true, withFileTypes: true }).filter((p) => p.isFile())
  .map((p) => join(p.parentPath, p.name).slice('paczka/'.length)).filter((p) => p !== 'wersja.json').map((p) => [p, readFileSync(join('paczka', p), 'utf8')]));

/** Kolejna publikacja: inna treść strony i inna nazwa funkcji importowanej z wersja.js, więc mieszanka plików nie zadziała. */
function publikacja(n, { rodzaj = 'kandydat', zmiana = {} } = {}) {
  const pliki = { ...WZOR };
  pliki['index.html'] = pliki['index.html'].replace('<h1>', `<h1 data-publikacja="${n}">`);
  pliki['js/wersja.js'] = pliki['js/wersja.js'].replace('function napisy', `function napisy${n}`);
  pliki['js/start.js'] = `${pliki['js/start.js'].replace(/\bnapisy\b/g, `napisy${n}`)}\nwindow.publikacja = ${n};`;
  const adresy = { './': pliki['index.html'], ...pliki };
  const wersja = { commit: String(n).repeat(40), paczka: sha(JSON.stringify(pliki)), rodzaj, pliki: Object.fromEntries(Object.entries(adresy).map(([k, v]) => [k, sha(v)])), ...zmiana };
  return { ...adresy, 'wersja.json': JSON.stringify(wersja), wersja };
}

/** Adres jak na stronach GitHuba: pamięć podręczna na 10 minut. `podaj(plik)` zwraca treść albo undefined (404). */
async function adres(podaj) {
  const s = http.createServer((q, o) => {
    const m = /^\/dziennik-nawykow\/(app|podglad)\/(.*)$/.exec(q.url.split('?')[0]);
    const plik = m && (m[2] || './');
    const tresc = m && podaj(plik, m[1]);
    if (tresc === undefined || tresc === null) return o.writeHead(404).end();
    o.writeHead(200, { 'Content-Type': `${plik === './' ? 'text/html' : TYPY[extname(plik)]}; charset=utf-8`, 'Cache-Control': 'max-age=600' }).end(tresc);
  });
  await new Promise((k) => s.listen(0, '127.0.0.1', k));
  return { url: (k = 'podglad') => `http://localhost:${s.address().port}/dziennik-nawykow/${k}/`, stop: () => new Promise((k) => { s.closeAllConnections(); s.close(k); }) };
}

/** Karta, która liczy wczytania strony; `otworz` działa jak ponowne wejście pod adres. */
async function karta(browser, a, { skrypt, katalog } = {}) {
  const p = await (await browser.newContext()).newPage();
  if (skrypt) await p.addInitScript(skrypt);
  const k = { p, wczytan: 0, otworz: async () => { await p.goto('about:blank'); k.wczytan = 0; await p.goto(a.url(katalog)); } };
  p.on('load', () => { if (p.url() !== 'about:blank') k.wczytan += 1; });
  return k;
}
const stopka = (p) => p.locator('#wersja');
const KANDYDAT = 'kandydat — nie wydanie';
const pelny = (x) => new RegExp(`^wersja ${x.wersja.commit.slice(0, 7)}\\s+paczka ${x.wersja.paczka.slice(0, 8)}\\s+${KANDYDAT}$`);
/** HTML, start.js i zależności z tej samej publikacji. */
const calosc = async (p, n) => { await expect.poll(() => p.evaluate(() => [document.querySelector('h1').dataset.publikacja, window.publikacja]).catch(() => null)).toEqual([String(n), n]); };

test.describe('REQ-008, punkt 3: napis zależnie od pliku wersji', () => {
  const przypadki = [
    ['kandydat', publikacja(1), (x) => pelny(x)],
    ['wydanie', publikacja(1, { rodzaj: 'wydanie' }), (x) => new RegExp(`^wersja 1111111\\s+paczka ${x.wersja.paczka.slice(0, 8)}$`)],
    ['bez rodzaju', publikacja(1, { zmiana: { rodzaj: undefined } }), () => /^wersja nieznana$/],
    ['brak pliku', { ...publikacja(1), 'wersja.json': undefined }, () => /^wersja nieznana$/],
    ['zły JSON', { ...publikacja(1), 'wersja.json': '{' }, () => /^wersja nieznana$/],
    ['kandydat bez listy plików', publikacja(1, { zmiana: { pliki: undefined } }), (x) => pelny(x)],
  ];
  for (const [nazwa, x, napis] of przypadki) {
    test(nazwa, async ({ browser }) => {
      const a = await adres((plik) => x[plik]);
      const k = await karta(browser, a);
      const bledy = [];
      k.p.on('pageerror', (e) => bledy.push(e.message));
      await k.otworz();
      await expect(stopka(k.p)).toHaveText(napis(x), { useInnerText: true });
      await k.p.waitForTimeout(400);
      await expect(stopka(k.p)).toHaveText(napis(x), { useInnerText: true });
      expect(k.wczytan).toBe(['kandydat', 'wydanie'].includes(nazwa) ? 2 : 1);
      expect(bledy).toEqual([]);
      await a.stop();
    });
  }
});

test('REQ-008 po publikacji napis zgadza się z kodem; jedno odświeżenie na paczkę', async ({ browser }) => {
  let x = publikacja(1);
  const a = await adres((plik) => x[plik]);
  const k = await karta(browser, a);
  for (const n of [1, 2, 3]) {
    x = publikacja(n);
    for (const wczytan of [2, 1]) {
      await k.otworz();
      await expect(stopka(k.p)).toHaveText(pelny(x), { useInnerText: true });
      await calosc(k.p, n);
      await k.p.waitForTimeout(300);
      expect(k.wczytan).toBe(wczytan);
    }
  }
  await a.stop();
});

test('REQ-008 adres oddaje jeszcze stare pliki: tylko napis kandydata, bez odświeżania', async ({ browser }) => {
  const [x1, x2] = [publikacja(1), publikacja(2)];
  let podaj = (plik) => x1[plik];
  const a = await adres((plik) => podaj(plik));
  const k = await karta(browser, a);
  await k.otworz();
  await expect(stopka(k.p)).toHaveText(pelny(x1), { useInnerText: true });
  podaj = (plik) => (plik === 'wersja.json' ? x2 : x1)[plik];
  await k.otworz();
  await k.p.waitForTimeout(800);
  await expect(stopka(k.p)).toHaveText(KANDYDAT, { useInnerText: true });
  await calosc(k.p, 1);
  expect(k.wczytan).toBe(1);
  podaj = (plik) => x2[plik];
  await k.otworz();
  await expect(stopka(k.p)).toHaveText(pelny(x2), { useInnerText: true });
  await calosc(k.p, 2);
  await a.stop();
});

test('REQ-008 pliki z dwóch wersji, które do siebie nie pasują, naprawiają się po pełnej publikacji', async ({ browser }) => {
  const [x1, x2] = [publikacja(1), publikacja(2)];
  let podaj = (plik) => (plik === 'js/wersja.js' ? x1 : x2)[plik];
  const a = await adres((plik) => podaj(plik));
  const k = await karta(browser, a);
  await k.otworz();
  await k.p.waitForTimeout(500);
  expect([await k.p.evaluate('window.publikacja'), k.wczytan]).toEqual([undefined, 1]);
  podaj = (plik) => x2[plik];
  await k.otworz();
  await expect(stopka(k.p)).toHaveText(pelny(x2), { useInnerText: true });
  await calosc(k.p, 2);
  await a.stop();
});

for (const [co, zacznij, skoncz] of [
  ['użytkownik pisze', (p) => p.evaluate(() => { const i = document.createElement('input'); i.id = 'proba'; document.body.append(i); i.value = 'Czyt'; }), (p) => p.evaluate(() => { document.querySelector('#proba').value = ''; })],
  ['pole jest aktywne', (p) => p.evaluate(() => { const i = document.createElement('input'); i.id = 'proba'; document.body.append(i); i.focus(); }), (p) => p.evaluate(() => document.querySelector('#proba').blur())],
  ['otwarte jest pytanie', (p) => p.evaluate(() => { const d = document.createElement('dialog'); d.id = 'proba'; document.body.append(d); d.showModal(); }), (p) => p.evaluate(() => document.querySelector('#proba').close())],
]) {
  test(`REQ-008 odświeżenie czeka, gdy ${co}; napis kandydata widać od razu`, async ({ browser }) => {
    const x = publikacja(1);
    const a = await adres((plik) => x[plik]);
    // Plik wersji dochodzi dopiero na znak testu, żeby stan strony był gotowy wcześniej. Po odświeżeniu już nie.
    const k = await karta(browser, a, { skrypt: () => {
      if (sessionStorage.length) return;
      const f = window.fetch; const brama = new Promise((r) => { window.pusc = r; });
      window.fetch = async (...y) => { await brama; return f(...y); };
    } });
    await k.otworz();
    await zacznij(k.p);
    await k.p.evaluate('pusc()');
    await expect(stopka(k.p)).toHaveText(KANDYDAT, { useInnerText: true });
    await k.p.waitForTimeout(900);
    expect(k.wczytan).toBe(1);
    await skoncz(k.p);
    await expect(stopka(k.p)).toHaveText(pelny(x), { useInnerText: true });
    expect(k.wczytan).toBe(2);
    await a.stop();
  });
}

test('REQ-008 strona nie odświeża się w kółko', async ({ browser }) => {
  const [x1, x2] = [publikacja(1), publikacja(2)];
  const a = await adres((plik) => x1[plik]);
  const bez = await karta(browser, a, { skrypt: "Storage.prototype.setItem = () => { throw new DOMException('x', 'QuotaExceededError'); }" });
  await bez.otworz();
  await bez.p.waitForTimeout(800);
  await expect(stopka(bez.p)).toHaveText(KANDYDAT, { useInnerText: true });
  expect(bez.wczytan).toBe(1);
  await a.stop();
  let x = x2;
  const b = await adres((plik) => { if (plik === 'wersja.json') x = x === x1 ? x2 : x1; return x[plik]; });
  const k = await karta(browser, b);
  await k.otworz();
  await k.p.waitForTimeout(1200);
  await expect(stopka(k.p)).toHaveText(KANDYDAT, { useInnerText: true });
  expect(k.wczytan).toBe(2);
  await b.stop();
});

test('A-2 podgląd i wydanie pamiętają swoje paczki osobno', async ({ browser }) => {
  const [x1, x2] = [publikacja(1, { rodzaj: 'wydanie' }), publikacja(2)];
  const a = await adres((plik, katalog) => (katalog === 'app' ? x1 : x2)[plik]);
  const p = await (await browser.newContext()).newPage();
  for (const katalog of ['app', 'podglad', 'app']) {
    await p.goto(a.url(katalog));
    await calosc(p, katalog === 'app' ? 1 : 2);
    await expect(stopka(p)).toContainText(`paczka ${(katalog === 'app' ? x1 : x2).wersja.paczka.slice(0, 8)}`);
  }
  expect(await p.evaluate(() => Object.keys(localStorage).sort())).toEqual(['dziennik-nawykow/app/paczka', 'dziennik-nawykow/podglad/paczka']);
  await a.stop();
});
