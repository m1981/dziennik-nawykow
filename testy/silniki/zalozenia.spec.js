// Próby założeń z ARCH-001 (rozdz. 9) w obu silnikach. Numery P-n jak w tamtej tabeli.
import { test as t, expect } from '@playwright/test';
import { serwer } from './serwer.js';

const HTML = `<!doctype html><html lang="pl"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width">
<meta http-equiv="Content-Security-Policy" content="default-src 'self'"><title>próba</title></head><body>
<input id="pole" maxlength="40"><dialog id="okno"><form method="dialog"><button value="usun">Usuń</button><button value="anuluj">Anuluj</button></form></dialog>
<script type="module" src="start.js"></script></body></html>`;
const SW = "self.addEventListener('install',()=>self.skipWaiting());self.addEventListener('activate',e=>e.waitUntil(self.clients.claim()));self.addEventListener('fetch',()=>{})";
const pliki = { '/dziennik-nawykow/sw.js': ['text/javascript', SW], '/dziennik-nawykow/': ['text/html', '<!doctype html><title>wyżej</title>'] };
for (const k of ['app', 'podglad']) {
  const d = `/dziennik-nawykow/${k}/`;
  pliki[d] = pliki[`${d}index.html`] = ['text/html', HTML];
  pliki[`${d}start.js`] = ['text/javascript', "import { x } from './drugi.js'; window.gotowe = x;"];
  pliki[`${d}drugi.js`] = ['text/javascript', 'export const x = 1;'];
  pliki[`${d}sw.js`] = ['text/javascript', SW];
}
const MIEJSCE = "'dziennik-nawykow/' + location.pathname.split('/').filter((x) => x && !x.includes('.')).pop() + '/lista'";

let s;
t.beforeAll(async () => { s = await serwer(pliki); });
t.afterAll(async () => { await s.stop(); });
const otworz = async (kontekst, k = 'app') => { const p = await kontekst.newPage(); await p.goto(`${s.adres}/${k}/`); return p; };

t('P-1 moduły bez kroku budowania, przy zakazie obcych źródeł', async ({ context }) => {
  const p = await otworz(context);
  await expect.poll(() => p.evaluate('window.gotowe')).toBe(1);
  // Obcy adres naprawdę odpowiada: ta sama prośba ze strony bez zakazu przechodzi.
  const obcy = await serwer({ '/x': ['text/plain', 'x'] }, () => ({ 'Access-Control-Allow-Origin': '*' }));
  const adres = `${new URL(obcy.adres).origin}/x`;
  const pytaj = async (a) => { try { return await (await fetch(a)).text(); } catch { return 'zablokowane'; } };
  const bezZakazu = await context.newPage();
  await bezZakazu.goto(`${s.adres}/`);
  expect([await bezZakazu.evaluate(pytaj, adres), await p.evaluate(pytaj, adres)]).toEqual(['x', 'zablokowane']);
  await obcy.stop();
});

t('P-2 i P-3 podgląd widzi dane wydania, a nazwa z katalogu je rozdziela', async ({ context }) => {
  const [app, pod] = [await otworz(context), await otworz(context, 'podglad')];
  await app.evaluate("localStorage.setItem('wspolne', 'x')");
  expect(await pod.evaluate("localStorage.getItem('wspolne')")).toBe('x');
  expect(await app.evaluate(MIEJSCE)).toBe('dziennik-nawykow/app/lista');
  expect(await pod.evaluate(MIEJSCE)).toBe('dziennik-nawykow/podglad/lista');
  await pod.goto(`${s.adres}/podglad/index.html`);
  expect(await pod.evaluate(MIEJSCE)).toBe('dziennik-nawykow/podglad/lista');
});

t('P-4 mechanizm pracy bez sieci: katalog wyżej przejmuje podgląd, katalog obok nie', async ({ browser }) => {
  const przejmuje = async (skad) => {
    const c = await browser.newContext();
    const p = await c.newPage();
    await p.goto(s.adres + skad);
    if (!(await p.evaluate("'serviceWorker' in navigator"))) { await c.close(); return 'brak'; }
    await p.evaluate("navigator.serviceWorker.register('sw.js').then(() => navigator.serviceWorker.ready)");
    const v = await c.newPage();
    await v.goto(`${s.adres}/podglad/`);
    await v.waitForTimeout(300);
    const w = await v.evaluate('!!navigator.serviceWorker.controller');
    await c.close();
    return w;
  };
  const wynik = [await przejmuje('/'), await przejmuje('/app/')];
  t.skip(wynik.includes('brak'), 'silnik w teście nie ma tego mechanizmu');
  expect(wynik).toEqual([true, false]);
});

t('P-5 limit 40: znak ponad limit nie wchodzi na końcu ani w środku', async ({ context }) => {
  const p = await otworz(context);
  const pole = p.locator('#pole');
  await pole.pressSequentially('1234567890123456789012345678901234567890X');
  await expect(pole).toHaveValue('1234567890123456789012345678901234567890');
  await p.evaluate(() => document.querySelector('#pole').setSelectionRange(5, 5));
  await pole.pressSequentially('X');
  await expect(pole).toHaveValue('1234567890123456789012345678901234567890');
  await pole.fill('');
  await p.evaluate(() => { document.querySelector('#pole').focus(); document.execCommand('insertText', false, 'b'.repeat(45)); });
  await expect(pole).toHaveValue('b'.repeat(40));
  await pole.fill('');
  await p.evaluate(() => { document.querySelector('#pole').focus(); for (let i = 0; i < 45; i++) document.execCommand('insertText', false, '💧'); });
  // Ikona zajmuje dwa miejsca, tak samo w obu silnikach.
  expect(await p.evaluate(() => [...document.querySelector('#pole').value].length)).toBe(20);
});

t('P-6 dwa zapisy litery „Ć” są równe po sprowadzeniu do jednego', async ({ context }) => {
  const p = await otworz(context);
  const [bez, z] = await p.evaluate(() => { const m = (x) => x.toLocaleLowerCase('pl'); return [m('C\u0301wiczenia') === m('Ćwiczenia'), m('C\u0301wiczenia'.normalize('NFC')) === m('ćwiczenia')]; });
  expect([bez, z]).toEqual([false, true]);
});

t('P-7 dwie karty: świeży odczyt widzi zmianę z drugiej karty i jej nie gubi', async ({ context }) => {
  const [a, b] = [await otworz(context), await otworz(context)];
  await a.evaluate("localStorage.setItem('k', '[]')");
  const dodaj = (x) => { const l = JSON.parse(localStorage.getItem('k')); l.push(x); localStorage.setItem('k', JSON.stringify(l)); };
  await b.evaluate("localStorage.getItem('k')");
  await a.evaluate(dodaj, 'A');
  await b.evaluate(dodaj, 'B');
  await a.evaluate(dodaj, 'C');
  expect(await b.evaluate("localStorage.getItem('k')")).toBe('["A","B","C"]');
});

t('P-10 wiadomość o zmianie w innej karcie (WebKit jej nie przekazuje, projekt na niej nie polega)', async ({ context }) => {
  const [a, b] = [await otworz(context), await otworz(context)];
  await b.evaluate("window.wiesci = []; addEventListener('storage', (e) => wiesci.push(e.key))");
  await a.evaluate("localStorage.setItem('k', '1')");
  await b.waitForTimeout(1500);
  expect(await b.evaluate('wiesci')).toEqual(t.info().project.name === 'PLT-A' ? ['k'] : []);
});

t('P-8 test umie podstawić nieudany zapis, odczyt, odmowę i brak prośby', async ({ browser }) => {
  const z = async (skrypt, sprawdz) => { const c = await browser.newContext(); await c.addInitScript(skrypt); const p = await otworz(c); const w = await p.evaluate(sprawdz); await c.close(); return w; };
  const proba = (f) => `(() => { try { ${f}; return 'ok'; } catch (e) { return e.name; } })()`;
  expect(await z("Storage.prototype.setItem = () => { throw new DOMException('x', 'QuotaExceededError'); }", proba("localStorage.setItem('a','1')"))).toBe('QuotaExceededError');
  expect(await z("Storage.prototype.getItem = () => { throw new DOMException('x', 'SecurityError'); }", proba("localStorage.getItem('a')"))).toBe('SecurityError');
  const odmowa = "Object.defineProperty(navigator, 'storage', { configurable: true, value: { persist: () => { window.ile = (window.ile || 0) + 1; return Promise.resolve(false); } } })";
  expect(await z(odmowa, 'navigator.storage.persist().then((w) => [w, window.ile])')).toEqual([false, 1]);
  expect(await z("Object.defineProperty(navigator, 'storage', { configurable: true, value: undefined })", 'typeof navigator.storage?.persist')).toBe('undefined');
});

t('P-9 Esc w pytaniu zadanym po wcześniejszym „Usuń” nie znaczy „Usuń”', async ({ context }) => {
  const p = await otworz(context);
  await p.evaluate(() => document.querySelector('#okno').showModal());
  await p.getByRole('button', { name: 'Usuń' }).click();
  expect(await p.evaluate(() => document.querySelector('#okno').returnValue)).toBe('usun');
  await p.evaluate(() => { const o = document.querySelector('#okno'); o.returnValue = ''; o.showModal(); });
  await p.keyboard.press('Escape');
  await expect.poll(() => p.evaluate(() => document.querySelector('#okno').open)).toBe(false);
  expect(await p.evaluate(() => document.querySelector('#okno').returnValue)).not.toBe('usun');
});

t('P-11 nazwa z kodem strony jest zwykłym tekstem', async ({ context }) => {
  const p = await otworz(context);
  expect(await p.evaluate(() => { const e = document.createElement('li'); e.textContent = '<img src=x onerror=alert(1)>'; return e.children.length; })).toBe(0);
});

t('P-12 dane zostają po zamknięciu strony i otwarciu nowej', async ({ context }) => {
  const a = await otworz(context);
  await a.evaluate("localStorage.setItem('k', 'Czytanie')");
  await a.close();
  expect(await (await otworz(context)).evaluate("localStorage.getItem('k')")).toBe('Czytanie');
});

t('P-13 losowy numer nawyku jest dostępny', async ({ context }) => {
  const p = await otworz(context);
  expect(await p.evaluate('crypto.randomUUID()')).toMatch(/^[0-9a-f-]{36}$/);
});

t('P-14 nowa wersja przy ważnej pamięci podręcznej: puste okno zawsze widzi całość', async ({ browser }) => {
  let n = 1;
  const d = '/dziennik-nawykow/podglad/';
  const wersje = new Proxy({}, { get: (_, x) => ({ [d]: ['text/html', `<!doctype html><html data-html="${n}"><script type="module" src="lista.js"></script>`], [`${d}lista.js`]: ['text/javascript', `window.kod = ${n}`], [`${d}wersja.json`]: ['application/json', `{"paczka":${n}}`] })[x] });
  const z = await serwer(wersje, () => ({ 'Cache-Control': 'max-age=600' }));
  const stan = async (p) => { await expect.poll(() => p.evaluate('window.kod')).toBeTruthy(); return p.evaluate(async () => ({ html: +document.documentElement.dataset.html, kod: window.kod, napis: (await (await fetch('wersja.json')).json()).paczka })); };
  const c = await browser.newContext();
  const p = await c.newPage();
  await p.goto(`${z.adres}/podglad/`);
  await stan(p);
  n = 2;
  await p.goto('about:blank'); await p.goto(`${z.adres}/podglad/`);
  const ponownie = await stan(p);
  await p.reload();
  const odswiezona = await stan(p);
  const nowe = await (await browser.newContext()).newPage();
  await nowe.goto(`${z.adres}/podglad/`);
  const puste = await stan(nowe);
  // Powód samoodświeżania: stary kod zostaje, a w WebKit stoi przy nim już nowy napis.
  const napis = t.info().project.name === 'PLT-A' ? 1 : 2;
  expect(ponownie).toEqual({ html: 1, kod: 1, napis });
  expect(odswiezona).toEqual({ html: 2, kod: 1, napis });
  expect(puste).toEqual({ html: 2, kod: 2, napis: 2 });
  await z.stop();
});

t('P-15 po publikacji strona sama pobiera swoje pliki od nowa: napis zgadza się z kodem', async ({ browser }) => {
  let n = 1;
  const d = '/dziennik-nawykow/podglad/';
  // Szkic reguły 8 z ARCH-001: pamiętam paczkę, z którą wczytałem pliki; gdy adres podaje inną, pobieram wszystko i odświeżam raz.
  const start = () => `import { kod } from './lista.js'; window.kod = kod; window.start = ${n};
    const w = await (await fetch('wersja.json', { cache: 'no-store' })).json();
    const znana = localStorage.getItem('paczka');
    if (znana !== null && znana !== String(w.paczka)) {
      await Promise.all(w.pliki.map((p) => fetch(p, { cache: 'reload' })));
      localStorage.setItem('paczka', w.paczka); location.reload();
    } else { localStorage.setItem('paczka', w.paczka); window.napis = w.paczka; }`;
  const wersje = new Proxy({}, { get: (_, x) => ({ [d]: ['text/html', `<!doctype html><html data-html="${n}"><script type="module" src="start.js"></script>`], [`${d}start.js`]: ['text/javascript', start()], [`${d}lista.js`]: ['text/javascript', `export const kod = ${n}`], [`${d}wersja.json`]: ['application/json', `{"paczka":${n},"pliki":["./","start.js","lista.js"]}`] })[x] });
  const z = await serwer(wersje, () => ({ 'Cache-Control': 'max-age=600' }));
  const p = await (await browser.newContext()).newPage();
  const stan = () => p.evaluate(() => ({ html: +document.documentElement.dataset.html, start: window.start, kod: window.kod, napis: window.napis ?? null }));
  for (const oczekiwana of [1, 2, 3]) {
    n = oczekiwana;
    await p.goto('about:blank'); await p.goto(`${z.adres}/podglad/`);
    await expect.poll(async () => { try { return await stan(); } catch { return 'odświeżanie'; } }).toEqual({ html: n, start: n, kod: n, napis: n });
  }
  await z.stop();
});
