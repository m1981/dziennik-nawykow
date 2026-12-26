import assert from 'node:assert/strict';
import { appendFileSync, mkdirSync, mkdtempSync, readFileSync, renameSync, symlinkSync, unlinkSync, writeFileSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import { test } from 'node:test';
import { zloz } from '../../narzedzia/paczka.mjs';
import { potwierdz, roznice, waznosc } from '../../narzedzia/sprawdz-adres.mjs';
import { serwerKatalogow } from '../serwer.js';

const COMMIT = 'a'.repeat(40);
const zrodla = () => {
  const k = mkdtempSync(join(tmpdir(), 'dn-'));
  mkdirSync(join(k, 'strona/js'), { recursive: true });
  writeFileSync(join(k, 'strona/index.html'), '<!doctype html><title>ż</title>');
  writeFileSync(join(k, 'strona/js/a.js'), Buffer.from([0, 13, 10, 255, 128]));
  return { zrodlo: join(k, 'strona'), cel: join(k, 'paczka'), commit: COMMIT, rodzaj: 'kandydat' };
};

test('paczka to pliki bez zmian i plik wersji obok', () => {
  const z = zrodla();
  const w = zloz(z);
  assert.deepEqual(readFileSync(join(z.cel, 'js/a.js')), readFileSync(join(z.zrodlo, 'js/a.js')));
  assert.deepEqual(JSON.parse(readFileSync(join(z.cel, 'wersja.json'), 'utf8')), { commit: COMMIT, paczka: w.paczka, rodzaj: 'kandydat' });
  assert.match(w.paczka, /^[0-9a-f]{64}$/);
});

test('skrót zależy od treści i nazw plików, a nie od commita ani rodzaju', () => {
  const wzor = zloz(zrodla()).paczka;
  assert.equal(zloz({ ...zrodla(), commit: 'b'.repeat(40), rodzaj: 'wydanie' }).paczka, wzor);
  const tresc = zrodla(); appendFileSync(join(tresc.zrodlo, 'js/a.js'), ' ');
  assert.notEqual(zloz(tresc).paczka, wzor);
  const nazwa = zrodla(); renameSync(join(nazwa.zrodlo, 'js/a.js'), join(nazwa.zrodlo, 'js/b.js'));
  assert.notEqual(zloz(nazwa).paczka, wzor);
});

test('składanie odmawia, gdy paczka byłaby inna niż to, co trafi pod adres', () => {
  const z = (f) => { const x = zrodla(); f(x); return () => zloz(x); };
  assert.throws(z((x) => writeFileSync(join(x.zrodlo, 'js/.ukryty'), '')), /kropką/);
  assert.throws(z((x) => writeFileSync(join(x.zrodlo, 'wersja.json'), '{}')), /przy składaniu/);
  assert.throws(z((x) => symlinkSync('/etc/hostname', join(x.zrodlo, 'link'))), /dowiązania/);
  assert.throws(z((x) => unlinkSync(join(x.zrodlo, 'index.html'))), /brak index/);
  assert.throws(z((x) => mkdirSync(x.cel)), /już istnieje/);
  assert.throws(z((x) => { x.commit = 'main'; }), /40 znaków/);
  assert.throws(z((x) => { x.rodzaj = 'beta'; }), /rodzaj/);
});

test('sprawdzenie adresu wykrywa każdą różnicę', async (t) => {
  const z = zrodla(); zloz(z);
  const pod = `${z.cel}-pod-adresem`;
  const s = await serwerKatalogow({ podglad: pod });
  t.after(() => s.stop());
  const adres = `${s.adres}/podglad/`;
  assert.notDeepEqual(await roznice(adres, z.cel), [], 'nic pod adresem');
  zloz({ ...z, cel: pod });
  assert.deepEqual(await roznice(adres, z.cel), []);
  appendFileSync(join(pod, 'js/a.js'), ' ');
  assert.deepEqual(await roznice(adres, z.cel), ['js/a.js: inna treść', 'skrót paczki policzony spod adresu jest inny']);
  unlinkSync(join(pod, 'js/a.js'));
  assert.match((await roznice(adres, z.cel))[0], /404/);
  writeFileSync(join(pod, 'js/a.js'), readFileSync(join(z.cel, 'js/a.js')));
  writeFileSync(join(pod, 'wersja.json'), '{}');
  assert.deepEqual(await roznice(adres, z.cel), ['wersja.json: inna treść'], 'stary plik wersji');
});

test('czas czekania to najdłuższa ważność kopii; bez jawnego czasu sprawdzenie odmawia', async (t) => {
  const z = zrodla(); zloz(z);
  let pamiec = (plik) => (plik.endsWith('a.js') ? 'public, max-age=700' : 'max-age=600');
  const s = await serwerKatalogow({ podglad: z.cel }, (plik) => pamiec(plik));
  t.after(() => s.stop());
  assert.equal(await waznosc(`${s.adres}/podglad/`, z.cel), 700);
  pamiec = (plik) => (plik.endsWith('a.js') ? 's-maxage=700' : 'max-age=600');
  await assert.rejects(waznosc(`${s.adres}/podglad/`, z.cel), /a\.js: adres nie podaje/);
});

/** Podstawiony zegar: `zgodny(czas)` mówi, czy w tej sekundzie pod adresem jest właściwa paczka. */
const zZegarem = (zgodny, ileWazne = async () => 600) => {
  let czas = 0;
  return potwierdz({ porownaj: async () => (zgodny(czas) ? [] : ['a.js: inna treść']), ileWazne, czekaj: async (s) => { czas += s; } });
};

test('„ZGODNE” pada dopiero po wygaśnięciu starych kopii', async () => {
  assert.equal(await zZegarem(() => true), 630);
  assert.equal(await zZegarem((czas) => czas >= 120), 750, 'liczone od chwili, gdy paczka się pojawiła');
  assert.equal(await zZegarem((czas) => czas !== 300), 960, 'chwilowy powrót starej treści zaczyna liczenie od nowa');
  assert.equal(await zZegarem(() => true, async () => 0), 30);
});

test('potwierdzenie kończy się błędem, gdy paczki nie ma, wraca stara albo kopie są ważne za długo', async () => {
  await assert.rejects(zZegarem(() => false), /NIEZGODNE/);
  await assert.rejects(zZegarem((czas) => czas % 600 !== 0), /NIEZGODNE/);
  await assert.rejects(zZegarem(() => true, async () => 601), /ważne 601 s/);
  await assert.rejects(zZegarem(() => true, async () => { throw new Error('adres nie podaje'); }), /nie podaje/);
});

test('sprawdzenie pyta adres tak jak przeglądarka, bez omijania pamięci podręcznej', async (t) => {
  const z = zrodla(); zloz(z);
  const naglowki = [];
  const s = await serwerKatalogow({ podglad: z.cel }, (_, prosba) => { naglowki.push(prosba.headers); return 'max-age=600'; });
  t.after(() => s.stop());
  assert.deepEqual(await roznice(`${s.adres}/podglad/`, z.cel), []);
  await waznosc(`${s.adres}/podglad/`, z.cel);
  assert.ok(naglowki.length > 4 && naglowki.every((n) => !n['cache-control'] && !n.pragma));
});
