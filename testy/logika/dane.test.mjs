// REQ-005 i REQ-009: zapisywany tekst i miejsce zapisu (ARCH-001, decyzje A-2 i A-4).
import assert from 'node:assert/strict';
import { test } from 'node:test';
import { naTekst, nazwaMiejsca, odczytaj } from '../../strona/js/dane.js';

const DOKUMENT = { wersja: 1, nawyki: [{ id: 'a', nazwa: 'Czytanie' }, { id: 'b', nazwa: 'Spacer' }] };
const NIECZYTELNE = { blad: 'nieczytelne' };
const zNawykami = (...nawyki) => odczytaj(JSON.stringify({ wersja: 1, nawyki }));

test('ARCH-001 A-2: miejsce zapisu ma nazwę z katalogu strony', () => {
  assert.equal(nazwaMiejsca('/dziennik-nawykow/app/'), 'dziennik-nawykow/app/lista');
  assert.equal(nazwaMiejsca('/dziennik-nawykow/podglad/'), 'dziennik-nawykow/podglad/lista');
  assert.equal(nazwaMiejsca('/dziennik-nawykow/podglad/index.html'), 'dziennik-nawykow/podglad/lista');
});

test('REQ-005 zapisany tekst to JSON z wersją 1 i nawykami w kolejności', () => {
  assert.deepEqual(JSON.parse(naTekst(DOKUMENT)), {
    wersja: 1, nawyki: [{ id: 'a', nazwa: 'Czytanie' }, { id: 'b', nazwa: 'Spacer' }],
  });
});

test('REQ-005 odczyt oddaje zapisane nazwy i kolejność', () => {
  assert.deepEqual(odczytaj('{"wersja": 1, "nawyki": [{"id": "a", "nazwa": "Czytanie"}, {"id": "b", "nazwa": "Spacer"}]}'), { dokument: DOKUMENT });
  assert.deepEqual(odczytaj(naTekst(DOKUMENT)), { dokument: DOKUMENT });
});

test('REQ-009 brak zapisu to pusta lista, a nie błąd; zapisana pusta lista też', () => {
  assert.deepEqual(odczytaj(null), { dokument: { wersja: 1, nawyki: [] } });
  assert.deepEqual(odczytaj('{"wersja":1,"nawyki":[]}'), { dokument: { wersja: 1, nawyki: [] } });
});

test('ARCH-001 A-4: odczyt i zapis zachowują nieznane pola dokumentu i nawyku', () => {
  const nowszy = '{"wersja":1,"motyw":"ciemny","nawyki":[{"id":"a","nazwa":"Czytanie","dni":["2026-12-28"]}]}';
  const { dokument } = odczytaj(nowszy);
  assert.deepEqual(dokument, { wersja: 1, motyw: 'ciemny', nawyki: [{ id: 'a', nazwa: 'Czytanie', dni: ['2026-12-28'] }] });
  assert.deepEqual(JSON.parse(naTekst(dokument)), JSON.parse(nowszy));
});

test('REQ-009 tekst, który nie jest JSON-em, także pusty, jest nieczytelny', () => {
  for (const tekst of ['', ' ', 'to nie jest lista', '{"wersja":1,"nawyki":[']) assert.deepEqual(odczytaj(tekst), NIECZYTELNE, `„${tekst}”`);
});

test('REQ-009 JSON, który nie jest dokumentem, jest nieczytelny', () => {
  for (const tekst of ['null', '7', 'true', '"tekst"', '[]', '{}', '[{"id":"a","nazwa":"Czytanie"}]']) assert.deepEqual(odczytaj(tekst), NIECZYTELNE, tekst);
});

test('REQ-009 wersja inna niż 1, także wyższa, jest nieczytelna', () => {
  for (const wersja of [undefined, null, 0, 2, '1', true]) assert.deepEqual(odczytaj(JSON.stringify({ ...DOKUMENT, wersja })), NIECZYTELNE, `wersja: ${wersja}`);
});

test('REQ-009 nawyki, które nie są tablicą, są nieczytelne', () => {
  for (const nawyki of [undefined, null, 'Czytanie', 7, {}, { 0: { id: 'a', nazwa: 'Czytanie' }, length: 1 }]) {
    assert.deepEqual(odczytaj(JSON.stringify({ wersja: 1, nawyki })), NIECZYTELNE, JSON.stringify(nawyki));
  }
});

test('REQ-009 nawyk, który nie jest obiektem z nazwą, jest nieczytelny', () => {
  for (const nawyk of [null, 'Czytanie', 7, []]) assert.deepEqual(zNawykami(nawyk), NIECZYTELNE, JSON.stringify(nawyk));
  for (const nazwa of [undefined, null, 7, ['Czytanie']]) assert.deepEqual(zNawykami({ id: 'a', nazwa }), NIECZYTELNE, `nazwa: ${nazwa}`);
});

test('REQ-009 brak identyfikatora, pusty albo inny niż tekst jest nieczytelny', () => {
  for (const id of [undefined, null, '', 7]) assert.deepEqual(zNawykami({ id, nazwa: 'Czytanie' }), NIECZYTELNE, `id: ${id}`);
});

test('REQ-009 powtórzony identyfikator jest nieczytelny', () => {
  assert.deepEqual(zNawykami({ id: 'a', nazwa: 'Czytanie' }, { id: 'b', nazwa: 'Spacer' }, { id: 'a', nazwa: 'Woda' }), NIECZYTELNE);
});

test('REQ-009 jeden zły nawyk wśród dobrych wystarcza, żeby zapis był nieczytelny', () => {
  assert.deepEqual(zNawykami({ id: 'a', nazwa: 'Czytanie' }, { id: 'b' }), NIECZYTELNE);
  assert.deepEqual(zNawykami({ nazwa: 'Czytanie' }, { id: 'b', nazwa: 'Spacer' }), NIECZYTELNE);
});
