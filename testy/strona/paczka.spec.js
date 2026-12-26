// Ta sama paczka otwiera się w obu katalogach, na obu platformach.
import { expect, test } from '@playwright/test';
import { listaPlikow } from '../../narzedzia/paczka.mjs';
import { serwerKatalogow } from '../serwer.js';

let s;
test.beforeAll(async () => { s = await serwerKatalogow({ app: 'paczka', podglad: 'paczka' }); });
test.afterAll(async () => { await s.stop(); });

for (const katalog of ['app', 'podglad']) {
  test(`paczka otwiera się w katalogu ${katalog}/`, async ({ page }) => {
    const bledy = [];
    page.on('pageerror', (e) => bledy.push(e.message));
    // Przeglądarka sama pyta o ikonę strony; paczka jej jeszcze nie ma.
    page.on('response', (o) => { if (o.status() >= 400 && !o.url().includes('favicon')) bledy.push(`${o.status()}: ${o.url()}`); });
    page.on('request', (z) => { if (!z.url().startsWith(`${s.adres}/${katalog}/`) && !z.url().includes('favicon')) bledy.push(`poza paczką: ${z.url()}`); });
    await page.goto(`${s.adres}/${katalog}/`);
    await expect(page.getByRole('heading', { name: 'Dziennik nawyków' })).toBeVisible();
    const wersja = await (await page.request.get(`${s.adres}/${katalog}/wersja.json`)).json();
    expect(wersja.rodzaj).toBe('kandydat');
    expect(Object.keys(wersja.pliki)).toEqual(['./', ...listaPlikow('paczka').filter((x) => x !== 'wersja.json')]);
    expect(bledy).toEqual([]);
  });
}
