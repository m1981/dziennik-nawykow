// Dodawanie nawyków i zapis listy: GS-01, GS-03, REQ-001, REQ-002, REQ-005, REQ-007 (dodanie) i REQ-009 (co widać przy nieczytelnych danych).
import { expect, test } from '@playwright/test';
import { serwerKatalogow } from '../serwer.js';

const CZTERDZIESCI = '1234567890123456789012345678901234567890';
const MIEJSCE = 'dziennik-nawykow/podglad/lista';
const PUSTA = 'Podaj nazwę nawyku';
const POWTORZONA = 'Taki nawyk już jest na liście';
const NIEZAPISANE = 'Nie udało się zapisać zmian. Spróbuj ponownie.';
const NIECZYTELNE = 'Nie udało się odczytać zapisanych nawyków.';

let s;
test.beforeAll(async () => { s = await serwerKatalogow({ app: 'paczka', podglad: 'paczka' }); });
test.afterAll(async () => { await s.stop(); });

const otworz = async (kontekst, katalog = 'podglad') => { const p = await kontekst.newPage(); await p.goto(`${s.adres}/${katalog}/`); return p; };
const pole = (p) => p.getByRole('textbox', { name: 'Nowy nawyk', exact: true });
const przycisk = (p) => p.getByRole('button', { name: 'Dodaj', exact: true });
const nawyki = (p) => p.getByRole('listitem');
const komunikat = (p, tresc) => p.getByText(tresc, { exact: true });
const dodaj = async (p, nazwa) => { await pole(p).fill(nazwa); await przycisk(p).click(); };
const zapisane = (p) => p.evaluate((miejsce) => localStorage.getItem(miejsce), MIEJSCE);
const zapiszWprost = (p, dane) => p.evaluate(([miejsce, tekst]) => localStorage.setItem(miejsce, tekst), [MIEJSCE, dane]);
/** Strona, na której lista ma już nawyk „Czytanie”. */
const zCzytaniem = async (kontekst) => { const p = await otworz(kontekst); await dodaj(p, 'Czytanie'); await expect(nawyki(p)).toHaveText(['Czytanie']); return p; };

test('GS-01, REQ-001: „Czytanie” przyciskiem, „Spacer” klawiszem Enter; kolejność dodania, pole puste', async ({ context }) => {
  const p = await otworz(context);
  await expect(pole(p)).toHaveValue('');
  await expect(nawyki(p)).toHaveCount(0);
  await expect(komunikat(p, NIECZYTELNE)).toBeHidden();
  await pole(p).fill('Czytanie');
  await przycisk(p).click();
  await expect(nawyki(p)).toHaveText(['Czytanie']);
  await expect(pole(p)).toHaveValue('');
  await pole(p).fill('Spacer');
  await pole(p).press('Enter');
  await expect(nawyki(p)).toHaveText(['Czytanie', 'Spacer']);
  await expect(pole(p)).toHaveValue('');
});

for (const [co, tekst] of [['puste pole', ''], ['same spacje', '   ']]) {
  test(`REQ-002 punkt 1: ${co} to komunikat „${PUSTA}”, lista bez zmian`, async ({ context }) => {
    const p = await zCzytaniem(context);
    await dodaj(p, tekst);
    await expect(komunikat(p, PUSTA)).toBeVisible();
    await expect(nawyki(p)).toHaveText(['Czytanie']);
    await expect(pole(p)).toHaveValue(tekst);
  });
}

test('REQ-002 punkt 2: 41. znak nie wchodzi do pola ani na listę, bez komunikatu', async ({ context }) => {
  const p = await zCzytaniem(context);
  await expect(p.getByText(/^wersja /)).toBeVisible();
  const przed = await p.locator('body').innerText();
  await pole(p).pressSequentially(`${CZTERDZIESCI}X`);
  await expect(pole(p)).toHaveValue(CZTERDZIESCI);
  expect(await p.locator('body').innerText(), 'na stronie nic nie przybyło').toBe(przed);
  await przycisk(p).click();
  await expect(nawyki(p)).toHaveText(['Czytanie', CZTERDZIESCI]);
});

test('REQ-002 limit: 41. znak nie wchodzi też w środku tekstu', async ({ context }) => {
  const p = await otworz(context);
  await pole(p).pressSequentially(CZTERDZIESCI);
  await pole(p).evaluate((e) => e.setSelectionRange(5, 5));
  await pole(p).pressSequentially('X');
  await expect(pole(p)).toHaveValue(CZTERDZIESCI);
});

test('REQ-002 limit: z wklejonego dłuższego tekstu zostaje 40 pierwszych znaków', async ({ context }) => {
  const p = await otworz(context);
  await pole(p).focus();
  await p.evaluate((tekst) => document.execCommand('insertText', false, tekst), `${CZTERDZIESCI}XYZ`);
  await expect(pole(p)).toHaveValue(CZTERDZIESCI);
  await przycisk(p).click();
  await expect(nawyki(p)).toHaveText([CZTERDZIESCI]);
});

test('REQ-002 limit pola liczy też spacje na początku', async ({ context }) => {
  const p = await otworz(context);
  await pole(p).pressSequentially(`  ${CZTERDZIESCI}`);
  await expect(pole(p)).toHaveValue('  12345678901234567890123456789012345678');
  await przycisk(p).click();
  await expect(nawyki(p)).toHaveText(['12345678901234567890123456789012345678']);
});

test('REQ-002 punkt 3: „  Spacer  ” trafia na listę bez spacji', async ({ context }) => {
  const p = await zCzytaniem(context);
  await dodaj(p, '  Spacer  ');
  await expect(nawyki(p)).toHaveText(['Czytanie', 'Spacer']);
  // Porównanie tekstu na stronie pomija spacje z brzegów, więc dokładną nazwę pokazują zapisane dane.
  expect(JSON.parse(await zapisane(p)).nawyki.map((n) => n.nazwa)).toEqual(['Czytanie', 'Spacer']);
});

test('REQ-002 punkt 4: „czytanie” to powtórzenie, tekst zostaje w polu', async ({ context }) => {
  const p = await zCzytaniem(context);
  await dodaj(p, 'czytanie');
  await expect(komunikat(p, POWTORZONA)).toBeVisible();
  await expect(nawyki(p)).toHaveText(['Czytanie']);
  await expect(pole(p)).toHaveValue('czytanie');
});

test('REQ-002 punkt 5: „  czytanie  ” to powtórzenie; tekst zostaje, a komunikat znika po następnym znaku', async ({ context }) => {
  const p = await zCzytaniem(context);
  await dodaj(p, '  czytanie  ');
  await expect(komunikat(p, POWTORZONA)).toBeVisible();
  await expect(nawyki(p)).toHaveText(['Czytanie']);
  await expect(pole(p)).toHaveValue('  czytanie  ');
  await pole(p).pressSequentially('x');
  await expect(komunikat(p, POWTORZONA)).toBeHidden();
});

test('REQ-002 punkt 6: „ćwiczenia” po „Ćwiczenia” to powtórzenie', async ({ context }) => {
  const p = await zCzytaniem(context);
  await dodaj(p, 'Ćwiczenia');
  await expect(nawyki(p)).toHaveText(['Czytanie', 'Ćwiczenia']);
  await dodaj(p, 'ćwiczenia');
  await expect(komunikat(p, POWTORZONA)).toBeVisible();
  await expect(nawyki(p)).toHaveText(['Czytanie', 'Ćwiczenia']);
});

// Zmiana nazwy i usuwanie z warunku REQ-005 powstają w następnym przyroście, więc stan wyjściowy to GS-01.
test('REQ-005, GS-03 po GS-01: po zamknięciu strony i otwarciu nowej lista jest ta sama', async ({ context }) => {
  const p = await zCzytaniem(context);
  await dodaj(p, 'Spacer');
  await expect(nawyki(p)).toHaveText(['Czytanie', 'Spacer']);
  await p.close();
  await expect(nawyki(await otworz(context))).toHaveText(['Czytanie', 'Spacer']);
});

test('ARCH-001 A-2: ta sama paczka w app/ i podglad/ ma osobne listy', async ({ context }) => {
  const app = await otworz(context, 'app');
  await dodaj(app, 'Czytanie');
  await expect(nawyki(app)).toHaveText(['Czytanie']);
  const podglad = await otworz(context);
  await expect(pole(podglad)).toBeVisible();
  await expect(nawyki(podglad)).toHaveCount(0);
  await dodaj(podglad, 'Spacer');
  await expect(nawyki(podglad)).toHaveText(['Spacer']);
  await app.reload();
  await expect(nawyki(app)).toHaveText(['Czytanie']);
  expect(await app.evaluate(() => Object.keys(localStorage).sort())).toEqual(['dziennik-nawykow/app/lista', 'dziennik-nawykow/podglad/lista']);
});

test('ARCH-001 reguła 2: zmiana zrobiona w drugiej karcie nie ginie', async ({ context }) => {
  const [a, b] = [await otworz(context), await otworz(context)];
  await dodaj(a, 'Czytanie');
  await expect(nawyki(a)).toHaveText(['Czytanie']);
  await dodaj(b, 'Spacer');
  await expect(nawyki(b)).toHaveText(['Czytanie', 'Spacer']);
  await dodaj(a, 'Woda');
  await expect(nawyki(a)).toHaveText(['Czytanie', 'Spacer', 'Woda']);
  await expect(nawyki(await otworz(context))).toHaveText(['Czytanie', 'Spacer', 'Woda']);
});

test('ARCH-001 reguła 5: nazwa z kodem strony jest pokazana jako tekst, także po ponownym otwarciu', async ({ context }) => {
  const p = await otworz(context);
  await dodaj(p, '<img src=x onerror=alert(1)>');
  await expect(nawyki(p)).toHaveText(['<img src=x onerror=alert(1)>']);
  await expect(nawyki(await otworz(context))).toHaveText(['<img src=x onerror=alert(1)>']);
});

test('REQ-007 nieudany zapis przy dodawaniu: komunikat, lista bez zmian, tekst w polu; potem można powtórzyć', async ({ context }) => {
  const p = await zCzytaniem(context);
  await p.evaluate(() => {
    window.dawnyZapis = Storage.prototype.setItem;
    Storage.prototype.setItem = () => { throw new DOMException('brak miejsca', 'QuotaExceededError'); };
  });
  await dodaj(p, 'Spacer');
  await expect(komunikat(p, NIEZAPISANE)).toBeVisible();
  await expect(nawyki(p)).toHaveText(['Czytanie']);
  await expect(pole(p)).toHaveValue('Spacer');
  await expect(nawyki(await otworz(context))).toHaveText(['Czytanie']);
  // ARCH-001, rozdz. 2: komunikat znika na początku następnego działania, też bez zmiany tekstu w polu.
  await p.evaluate(() => { Storage.prototype.setItem = window.dawnyZapis; });
  await przycisk(p).click();
  await expect(nawyki(p)).toHaveText(['Czytanie', 'Spacer']);
  await expect(komunikat(p, NIEZAPISANE)).toBeHidden();
  await expect(pole(p)).toHaveValue('');
});

/** Ekran z REQ-009: komunikat zamiast listy i brak możliwości dodawania. */
const widacNieczytelne = async (p) => {
  await expect(komunikat(p, NIECZYTELNE)).toBeVisible();
  await expect(pole(p)).toBeHidden();
  await expect(przycisk(p)).toBeHidden();
  await expect(nawyki(p)).toHaveCount(0);
};

for (const [co, dane] of [
  ['tekst, który nie jest listą', 'to nie jest lista nawyków'],
  ['pusty tekst', ''],
  ['wyższa wersja zapisu', '{"wersja": 2, "nawyki": [{"id": "a", "nazwa": "Czytanie"}]}'],
]) {
  test(`REQ-009 punkt 1: ${co}: komunikat, brak pola dodawania, dane bez zmian`, async ({ context }) => {
    const p = await otworz(context);
    await zapiszWprost(p, dane);
    await p.reload();
    await widacNieczytelne(p);
    expect(await zapisane(p)).toBe(dane);
  });
}

test('REQ-009 punkt 6: przeglądarka odrzuca odczyt: ten sam komunikat, brak pola, dane bez zmian', async ({ context }) => {
  const dawna = await zCzytaniem(context);
  const dane = await zapisane(dawna);
  await context.addInitScript(() => { Storage.prototype.getItem = () => { throw new DOMException('odmowa', 'SecurityError'); }; });
  await widacNieczytelne(await otworz(context));
  expect(await zapisane(dawna)).toBe(dane);
});

test('ARCH-001 reguła 3: dane nieczytelne dopiero przy dodawaniu: ekran z REQ-009, nic nie jest zapisywane', async ({ context }) => {
  const p = await zCzytaniem(context);
  await zapiszWprost(p, 'to nie jest lista nawyków');
  await dodaj(p, 'Spacer');
  await widacNieczytelne(p);
  expect(await zapisane(p)).toBe('to nie jest lista nawyków');
});

/** Powrót użytkownika do strony: przeglądarka zgłasza wtedy `visibilitychange`, a strona nie jest ukryta. */
const wroc = async (p) => {
  expect(await p.evaluate(() => { document.dispatchEvent(new Event('visibilitychange')); return document.hidden; }), 'strona jest widoczna').toBe(false);
};

test('ARCH-001 reguła 2: po powrocie do strony widać nawyk dodany w drugiej karcie', async ({ context }) => {
  const [a, b] = [await zCzytaniem(context), await otworz(context)];
  await dodaj(b, 'Spacer');
  await expect(nawyki(b)).toHaveText(['Czytanie', 'Spacer']);
  await wroc(a);
  await expect(nawyki(a)).toHaveText(['Czytanie', 'Spacer']);
});

test('ARCH-001 reguła 2: odświeżenie po powrocie nie zmienia tekstu w polu dodawania', async ({ context }) => {
  const [a, b] = [await zCzytaniem(context), await otworz(context)];
  await pole(a).fill('  Woda');
  await dodaj(b, 'Spacer');
  await expect(nawyki(b)).toHaveText(['Czytanie', 'Spacer']);
  await wroc(a);
  await expect(nawyki(a)).toHaveText(['Czytanie', 'Spacer']);
  await expect(pole(a)).toHaveValue('  Woda');
});

test('ARCH-001 reguły 2 i 3: dane nieczytelne po powrocie do strony: ekran z REQ-009, dane bez zmian', async ({ context }) => {
  const p = await zCzytaniem(context);
  await zapiszWprost(p, 'to nie jest lista nawyków');
  await wroc(p);
  await widacNieczytelne(p);
  expect(await zapisane(p)).toBe('to nie jest lista nawyków');
});
