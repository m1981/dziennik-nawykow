// REQ-001 i REQ-002: limit znaków i dodanie nawyku (ARCH-001, rozdz. 2 oraz rozdz. 4, reguły 6 i 9).
import assert from 'node:assert/strict';
import { test } from 'node:test';
import { dodaj, ogranicz } from '../../strona/js/lista.js';

const CZTERDZIESCI = '1234567890123456789012345678901234567890';
const CZYTANIE = { id: 'a', nazwa: 'Czytanie' };
// Litera „Ć” ma dwa zapisy: jeden znak albo „C” i osobna kreska. Na ekranie wyglądają tak samo.
const CWICZENIA = '\u0106wiczenia';
const CWICZENIA_Z_KRESKA = 'C\u0301wiczenia';

test('REQ-002 limit: zostaje 40 pierwszych znaków', () => {
  assert.equal(ogranicz(`${CZTERDZIESCI}X`), CZTERDZIESCI);
  assert.equal(ogranicz(`${CZTERDZIESCI} i dalszy ciąg wklejonego tekstu`), CZTERDZIESCI);
});

test('REQ-002 limit: tekst do 40 znaków zostaje bez zmian', () => {
  for (const tekst of ['', 'Czytanie', '  czytanie  ', CZTERDZIESCI]) assert.equal(ogranicz(tekst), tekst);
});

test('REQ-002 limit liczy też spacje na początku i końcu', () => {
  assert.equal(ogranicz(`  ${CZTERDZIESCI}`), '  12345678901234567890123456789012345678');
  assert.equal(ogranicz('Czytanie                                        '), 'Czytanie                                ');
});

test('ARCH-001 reguła 9: ikona zajmuje co najmniej dwa miejsca i nie jest rozcinana', () => {
  assert.equal(ogranicz('💧'.repeat(21)), '💧'.repeat(20));
  assert.equal(ogranicz('12345678901234567890123456789012345678💧'), '12345678901234567890123456789012345678💧');
  assert.equal(ogranicz('123456789012345678901234567890123456789💧'), '123456789012345678901234567890123456789');
});

// Tylko funkcja `ogranicz`: w polu przeglądarki wcześniej tnie `maxlength`, po swojemu.
test('ARCH-001 reguła 9: sama funkcja `ogranicz` zostawia ikonę złożoną z kilku znaków całą albo wcale', () => {
  // Flaga zajmuje 4 miejsca, rodzina 8: ucięta flaga byłaby literą, a ucięta rodzina inną ikoną.
  assert.equal(ogranicz('123456789012345678901234567890123456🇵🇱'), '123456789012345678901234567890123456🇵🇱');
  assert.equal(ogranicz('12345678901234567890123456789012345678🇵🇱'), '12345678901234567890123456789012345678');
  assert.equal(ogranicz('12345678901234567890123456789012345👨‍👩‍👧'), '12345678901234567890123456789012345');
});

test('REQ-001 nowy nawyk trafia na koniec listy z podanym identyfikatorem', () => {
  assert.deepEqual(dodaj([], 'Czytanie', 'a'), { lista: [CZYTANIE] });
  assert.deepEqual(dodaj([CZYTANIE, { id: 'b', nazwa: 'Spacer' }], 'Woda', 'c'), {
    lista: [CZYTANIE, { id: 'b', nazwa: 'Spacer' }, { id: 'c', nazwa: 'Woda' }],
  });
});

test('REQ-002 punkt 1: pusta nazwa albo same spacje to odmowa „pusta”', () => {
  for (const nazwa of ['', ' ', '     ']) assert.deepEqual(dodaj([CZYTANIE], nazwa, 'b'), { blad: 'pusta' }, `„${nazwa}”`);
});

test('REQ-002 nazwa z jednego znaku i nazwa z 40 znaków są przyjmowane', () => {
  assert.deepEqual(dodaj([], 'X', 'a'), { lista: [{ id: 'a', nazwa: 'X' }] });
  assert.deepEqual(dodaj([], CZTERDZIESCI, 'a'), { lista: [{ id: 'a', nazwa: CZTERDZIESCI }] });
});

test('REQ-002 punkt 3: na listę trafia nazwa bez spacji z początku i końca, spacje w środku zostają', () => {
  assert.deepEqual(dodaj([CZYTANIE], '  Spacer  ', 'b'), { lista: [CZYTANIE, { id: 'b', nazwa: 'Spacer' }] });
  assert.deepEqual(dodaj([], ' Spacer wieczorem ', 'b'), { lista: [{ id: 'b', nazwa: 'Spacer wieczorem' }] });
});

test('REQ-002 punkty 4 i 5: ta sama nazwa mimo wielkości liter i spacji to odmowa „powtorzona”', () => {
  const lista = [CZYTANIE, { id: 'b', nazwa: 'Spacer' }];
  for (const nazwa of ['Czytanie', 'czytanie', 'CZYTANIE', '  czytanie  ', 'spacer']) {
    assert.deepEqual(dodaj(lista, nazwa, 'c'), { blad: 'powtorzona' }, `„${nazwa}”`);
  }
});

test('REQ-002 punkt 6: polskie litery też porównuje się bez wielkości', () => {
  assert.deepEqual(dodaj([{ id: 'a', nazwa: CWICZENIA }], '\u0107wiczenia', 'b'), { blad: 'powtorzona' });
  assert.deepEqual(dodaj([{ id: 'a', nazwa: 'Zażółć gęślą jaźń' }], 'ZAŻÓŁĆ GĘŚLĄ JAŹŃ', 'b'), { blad: 'powtorzona' });
});

test('ARCH-001 reguła 6: dwa zapisy litery „Ć” to ta sama nazwa, w obie strony', () => {
  assert.deepEqual(dodaj([{ id: 'a', nazwa: CWICZENIA }], CWICZENIA_Z_KRESKA, 'b'), { blad: 'powtorzona' });
  assert.deepEqual(dodaj([{ id: 'a', nazwa: CWICZENIA_Z_KRESKA }], '\u0107wiczenia', 'b'), { blad: 'powtorzona' });
});

test('REQ-002 nazwa różniąca się czymś więcej niż wielkością liter to nowy nawyk', () => {
  const lista = [{ id: 'a', nazwa: CWICZENIA }];
  for (const nazwa of ['Cwiczenia', '\u0106wiczenia rano', '\u0106wiczeni']) {
    assert.deepEqual(dodaj(lista, nazwa, 'b'), { lista: [...lista, { id: 'b', nazwa }] });
  }
});

test('ARCH-001 A-4: dodanie zachowuje nieznane pola innych nawyków', () => {
  const zHistoria = { id: 'a', nazwa: 'Czytanie', dni: ['2026-12-28'] };
  assert.deepEqual(dodaj([zHistoria], 'Spacer', 'b'), {
    lista: [{ id: 'a', nazwa: 'Czytanie', dni: ['2026-12-28'] }, { id: 'b', nazwa: 'Spacer' }],
  });
});
