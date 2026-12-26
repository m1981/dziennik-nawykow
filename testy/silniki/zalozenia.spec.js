// Próby założeń z ARCH-001 (rozdz. 9) w obu silnikach. Numery P-n jak w tamtej tabeli.
import { createHash } from 'node:crypto';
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

// Szkic reguły 8 z ARCH-001: osobny plik bez importów. Pamięta paczkę, którą sam pobrał i sprawdził. Gdy plik wersji podaje inną
// (albo pamięci nie ma), pobiera wszystko od nowa, porównuje skróty i odświeża stronę. Nie wystarczy zajrzeć do pamięci podręcznej
// (`force-cache`): WebKit pyta wtedy serwer, więc wynik nie mówi, z których plików działa strona (pomiar w CI, przebieg 52016445827).
const ODSWIEZ = `
  const skrot = async (o) => [...new Uint8Array(await crypto.subtle.digest('SHA-256', await o.arrayBuffer()))].map((b) => b.toString(16).padStart(2, '0')).join('');
  const pobrane = async (pliki) => (await Promise.all(Object.entries(pliki).map(async ([p, s]) => { const o = await fetch(p, { cache: 'reload' }); return o.status === 200 && await skrot(o) === s; }))).every(Boolean);
  const pisze = () => [...document.querySelectorAll('input')].some((x) => x.value || x === document.activeElement);
  const probuj = (f) => { try { return f() ?? null; } catch { return null; } };
  window.wersjaStrony = (async () => {
    const w = await (await fetch('wersja.json', { cache: 'no-store' })).json();
    const dopiero = probuj(() => sessionStorage.getItem('odswiezono'));
    probuj(() => sessionStorage.removeItem('odswiezono'));
    if (probuj(() => localStorage.getItem('paczka')) === w.paczka) return { w, zgodna: true };
    if (dopiero || !(await pobrane(w.pliki))) return { w, zgodna: false };
    while (pisze()) await new Promise((k) => setTimeout(k, 100));
    if (probuj(() => { sessionStorage.setItem('odswiezono', 'tak'); localStorage.setItem('paczka', w.paczka); return true; })) location.reload();
    return { w, zgodna: false };
  })();`;
const sha = (x) => createHash('sha256').update(x).digest('hex');
/** Każda wersja zmienia nazwę importowanej funkcji, więc mieszanka plików z dwóch wersji nie uruchamia start.js. */
const wydanie = (n) => {
  const tresc = {
    './': `<!doctype html><html data-html="${n}"><input><script type="module" src="odswiez.js"></script><script type="module" src="start.js"></script>`,
    'odswiez.js': ODSWIEZ,
    'start.js': `import { kod${n} } from './lista.js'; window.kod = kod${n}; window.start = ${n}; const { w, zgodna } = await window.wersjaStrony; if (zgodna) window.napis = w.paczka;`,
    'lista.js': `export const kod${n} = ${n}`,
  };
  return { ...tresc, 'wersja.json': JSON.stringify({ paczka: `p${n}`, pliki: Object.fromEntries(Object.entries(tresc).map(([k, v]) => [k, sha(v)])) }) };
};
/** Adres podglądu z pamięcią podręczną na 10 minut, jak na stronach GitHuba. `podaj(plik)` mówi, z której wersji jest plik. */
const adresZWersjami = (podaj) => serwer(new Proxy({}, { get: (_, sciezka) => {
  const plik = sciezka.replace('/dziennik-nawykow/podglad/', '') || './';
  const tresc = wydanie(podaj(plik))[plik];
  return tresc && [plik === './' ? 'text/html' : plik.endsWith('.js') ? 'text/javascript' : 'application/json', tresc];
} }), () => ({ 'Cache-Control': 'max-age=600' }));
const stanStrony = (p) => p.evaluate(() => ({ html: +document.documentElement.dataset.html, start: window.start, kod: window.kod, napis: window.napis ?? null })).catch(() => 'odświeżanie');
const calosc = (n) => ({ html: n, start: n, kod: n, napis: `p${n}` });

/** Liczy wczytania strony i otwiera ją od nowa, jak użytkownik wracający do adresu. */
const okno = async (browser, z, skrypt) => {
  const p = await (await browser.newContext()).newPage();
  if (skrypt) await p.addInitScript(skrypt);
  const o = { p, ile: 0, otworz: async () => { await p.goto('about:blank'); o.ile = 0; await p.goto(`${z.adres}/podglad/`); } };
  p.on('load', () => { if (p.url() !== 'about:blank') o.ile += 1; });
  return o;
};

t('P-15 po publikacji strona sama pobiera swoje pliki od nowa: napis zgadza się z kodem', async ({ browser }) => {
  let n = 1;
  const z = await adresZWersjami(() => n);
  const o = await okno(browser, z);
  for (n of [1, 2, 3]) {
    for (const wczytan of [2, 1]) { // pierwsze otwarcie paczki odświeża raz, następne wcale
      await o.otworz();
      await expect.poll(() => stanStrony(o.p)).toEqual(calosc(n));
      await o.p.waitForTimeout(300);
      expect(o.ile).toBe(wczytan);
    }
  }
  await z.stop();
});

t('P-16 mieszanka plików z dwóch wersji naprawia się sama', async ({ browser }) => {
  let podaj = (plik) => (plik === 'lista.js' ? 1 : 2);
  const z = await adresZWersjami((plik) => podaj(plik));
  const o = await okno(browser, z);
  await o.otworz();
  await o.p.waitForTimeout(700);
  expect([await stanStrony(o.p), o.ile]).toEqual([{ html: 2, start: undefined, kod: undefined, napis: null }, 1]);
  podaj = () => 2;
  await o.otworz();
  await expect.poll(() => stanStrony(o.p)).toEqual(calosc(2));
  await z.stop();
});

t('P-17 gdy adres oddaje jeszcze stary plik, nie ma napisu ani odświeżania w kółko', async ({ browser }) => {
  let podaj = () => 1;
  const z = await adresZWersjami((plik) => podaj(plik));
  const o = await okno(browser, z);
  await o.otworz();
  await expect.poll(() => stanStrony(o.p)).toEqual(calosc(1));
  podaj = (plik) => (plik === 'wersja.json' ? 2 : 1);
  await o.otworz();
  await o.p.waitForTimeout(1000);
  expect([await stanStrony(o.p), o.ile]).toEqual([{ ...calosc(1), napis: null }, 1]);
  podaj = () => 2;
  await o.otworz();
  await expect.poll(() => stanStrony(o.p)).toEqual(calosc(2));
  await z.stop();
});

t('P-18 odświeżenie czeka, aż użytkownik skończy pisać', async ({ browser }) => {
  const z = await adresZWersjami(() => 1);
  // Plik wersji dochodzi dopiero wtedy, gdy pole ma już treść.
  const o = await okno(browser, z, () => {
    if (sessionStorage.getItem('odswiezono')) return;
    const f = window.fetch; const brama = new Promise((k) => { window.pusc = k; });
    window.fetch = async (...x) => { await brama; return f(...x); };
  });
  await o.otworz();
  const pole = o.p.locator('input');
  await pole.fill('Czyt');
  await o.p.evaluate('pusc()');
  await o.p.waitForTimeout(1000);
  await expect(pole).toHaveValue('Czyt');
  expect([(await stanStrony(o.p)).napis, o.ile]).toEqual([null, 1]);
  await pole.fill('');
  await pole.blur();
  await expect.poll(() => stanStrony(o.p)).toEqual(calosc(1));
  expect(o.ile).toBe(2);
  await z.stop();
});

t('P-19 gdy paczki nie da się zapamiętać albo adres oddaje na zmianę dwie wersje, strona nie odświeża się w kółko', async ({ browser }) => {
  const z = await adresZWersjami(() => 1);
  const bezPamieci = await okno(browser, z, "Storage.prototype.setItem = () => { throw new DOMException('x', 'QuotaExceededError'); }");
  await bezPamieci.otworz();
  await bezPamieci.p.waitForTimeout(1000);
  expect([(await stanStrony(bezPamieci.p)).napis, bezPamieci.ile]).toEqual([null, 1]);
  await z.stop();
  let pytan = 0;
  let n = 1;
  const zmienny = await adresZWersjami((plik) => { if (plik === 'wersja.json') { pytan += 1; n = 1 + (pytan % 2); } return n; });
  const o = await okno(browser, zmienny);
  await o.otworz();
  await o.p.waitForTimeout(1500);
  expect([(await stanStrony(o.p)).napis, o.ile]).toEqual([null, 2]);
  await zmienny.stop();
});
