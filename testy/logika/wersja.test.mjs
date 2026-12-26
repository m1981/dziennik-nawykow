// REQ-008: napisy na dole ekranu z treści pliku wersji.
import assert from 'node:assert/strict';
import { test } from 'node:test';
import { napisy } from '../../strona/js/wersja.js';

const PLIK = { commit: '0123456789abcdef0123456789abcdef01234567', paczka: 'fedcba98'.repeat(8), rodzaj: 'kandydat', pliki: {} };
const zPliku = (zmiana = {}) => napisy(JSON.stringify({ ...PLIK, ...zmiana }));
const NIEZNANA = { nieznana: true };

test('REQ-008 kandydat: 7 znaków commita, 8 znaków paczki i znacznik kandydata', () => {
  assert.deepEqual(zPliku(), { wersja: '0123456', paczka: 'fedcba98', kandydat: true });
});

test('REQ-008 wydanie: te same znaki, bez znacznika kandydata', () => {
  assert.deepEqual(zPliku({ rodzaj: 'wydanie' }), { wersja: '0123456', paczka: 'fedcba98', kandydat: false });
});

test('REQ-008 brak pliku albo zła treść to wersja nieznana', () => {
  for (const tresc of [null, undefined, '', '{', 'null', '[]', '"tekst"', '7']) assert.deepEqual(napisy(tresc), NIEZNANA, String(tresc));
});

test('REQ-008 brak commita, skrótu albo rodzaju to wersja nieznana', () => {
  for (const pole of ['commit', 'paczka', 'rodzaj']) {
    for (const zla of [undefined, null, '', 7, 12345678]) assert.deepEqual(zPliku({ [pole]: zla }), NIEZNANA, `${pole}: ${zla}`);
  }
  assert.deepEqual(zPliku({ rodzaj: 'próba' }), NIEZNANA);
});

test('REQ-008 za krótki commit albo skrót to wersja nieznana, a nie krótszy napis', () => {
  assert.deepEqual(zPliku({ commit: '012345' }), NIEZNANA);
  assert.deepEqual(zPliku({ paczka: 'fedcba9' }), NIEZNANA);
  assert.deepEqual(zPliku({ commit: '0123456', paczka: 'fedcba98' }), { wersja: '0123456', paczka: 'fedcba98', kandydat: true });
});

test('REQ-008 znaki inne niż skrót to wersja nieznana', () => {
  assert.deepEqual(zPliku({ commit: '<b>12345' }), NIEZNANA);
  assert.deepEqual(zPliku({ paczka: 'x0123456789' }), NIEZNANA);
  assert.deepEqual(zPliku({ commit: 'x0123456789' }), NIEZNANA);
});

test('REQ-008 brak samej listy plików nie ukrywa wersji', () => {
  assert.deepEqual(zPliku({ pliki: undefined }), { wersja: '0123456', paczka: 'fedcba98', kandydat: true });
});
