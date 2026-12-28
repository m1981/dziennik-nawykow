// REQ-008, punkt 3: napis zależnie od pliku wersji, a dodanie nawyku „Czytanie” działa przy każdym z nich.
import { expect, test } from '@playwright/test';
import { serwerKatalogow } from '../serwer.js';

const PLIK = { commit: '0123456789abcdef0123456789abcdef01234567', paczka: 'fedcba98'.repeat(8), rodzaj: 'kandydat' };
const PELNY = ['wersja 0123456', 'paczka fedcba98', 'kandydat — nie wydanie'];
const NIEZNANA = ['wersja nieznana'];

let s;
test.beforeAll(async () => { s = await serwerKatalogow({ podglad: 'paczka' }); });
test.afterAll(async () => { await s.stop(); });

const dodajCzytanie = async (page) => {
  await page.getByRole('textbox', { name: 'Nowy nawyk', exact: true }).fill('Czytanie');
  await page.getByRole('button', { name: 'Dodaj', exact: true }).click();
  await expect(page.getByRole('listitem')).toHaveText(['Czytanie']);
};

for (const [nazwa, odpowiedz, napisy] of [
  ['kandydat', { json: PLIK }, PELNY],
  ['wydanie', { json: { ...PLIK, rodzaj: 'wydanie' } }, PELNY.slice(0, 2)],
  ['bez rodzaju', { json: { ...PLIK, rodzaj: undefined } }, NIEZNANA],
  ['brak pliku', { status: 404, body: JSON.stringify(PLIK) }, NIEZNANA],
  ['zła treść', { body: '<!doctype html>' }, NIEZNANA],
  ['brak sieci', null, NIEZNANA],
]) {
  test(`REQ-008 ${nazwa}`, async ({ page }) => {
    const bledy = [];
    page.on('pageerror', (e) => bledy.push(e.message));
    await page.route('**/wersja.json', (r) => (odpowiedz ? r.fulfill(odpowiedz) : r.abort()));
    await page.goto(`${s.adres}/podglad/`);
    await expect(page.locator('#wersja p')).toHaveText(napisy);
    await expect(page.locator('#wersja')).toBeInViewport();
    await dodajCzytanie(page);
    expect(bledy).toEqual([]);
  });
}

test('REQ-008, ARCH-001 reguła 8: lista nie czeka na plik wersji', async ({ page }) => {
  await page.route('**/wersja.json', () => {}); // odpowiedź nigdy nie przychodzi
  await page.goto(`${s.adres}/podglad/`);
  await dodajCzytanie(page);
});
