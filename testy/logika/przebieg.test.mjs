// REQ-001, REQ-002, REQ-005, REQ-007 i REQ-009: otwarcie i dodanie nawyku z podstawionym magazynem (ARCH-001, rozdz. 4, reguły 1–3).
import assert from 'node:assert/strict';
import { test } from 'node:test';
import { utworz } from '../../strona/js/przebieg.js';

const Z_CZYTANIEM = '{"wersja":1,"nawyki":[{"id":"a","nazwa":"Czytanie"}]}';

/** Magazyn w pamięci: `tekst` to zapisane dane, a przełączniki odmawiają odczytu albo zapisu. */
const pamiec = (tekst = null) => {
  const m = {
    tekst,
    bezOdczytu: false,
    bezZapisu: false,
    czytaj: () => { if (m.bezOdczytu) throw new Error('odczyt odrzucony'); return m.tekst; },
    zapisz: (nowy) => { if (m.bezZapisu) throw new Error('zapis odrzucony'); m.tekst = nowy; },
    usun: () => { m.tekst = null; },
    poprosOTrwalosc: () => {},
  };
  return m;
};
const karta = (magazyn) => utworz({ magazyn, noweId: () => crypto.randomUUID() });
const skrot = ({ stan, lista }) => [stan, ...lista.map((nawyk) => nawyk.nazwa)];

test('REQ-009 otwarcie bez zapisanych danych pokazuje pustą listę', () => {
  assert.deepEqual(skrot(karta(pamiec()).otworz()), ['odczytane']);
});

test('REQ-005 otwarcie oddaje zapisaną listę i nie zmienia danych', () => {
  const m = pamiec(Z_CZYTANIEM);
  const wynik = karta(m).otworz();
  assert.equal(wynik.stan, 'odczytane');
  assert.deepEqual(wynik.lista, [{ id: 'a', nazwa: 'Czytanie' }]);
  assert.equal(m.tekst, Z_CZYTANIEM);
});

test('REQ-001 dodanie zapisuje nawyk na końcu listy, z nowym identyfikatorem', () => {
  const m = pamiec(Z_CZYTANIEM);
  const p = utworz({ magazyn: m, noweId: () => 'nowy' });
  p.otworz();
  const wynik = p.dodaj('  Spacer  ');
  assert.equal(wynik.stan, 'zapisane');
  assert.deepEqual(wynik.lista, [{ id: 'a', nazwa: 'Czytanie' }, { id: 'nowy', nazwa: 'Spacer' }]);
  assert.deepEqual(JSON.parse(m.tekst), { wersja: 1, nawyki: [{ id: 'a', nazwa: 'Czytanie' }, { id: 'nowy', nazwa: 'Spacer' }] });
});

test('REQ-005 po każdym dodaniu nowo otwarta strona widzi tę samą listę', () => {
  const m = pamiec();
  const p = karta(m);
  p.otworz();
  assert.deepEqual(skrot(p.dodaj('Czytanie')), ['zapisane', 'Czytanie']);
  assert.deepEqual(skrot(karta(m).otworz()), ['odczytane', 'Czytanie']);
  assert.deepEqual(skrot(p.dodaj('Spacer')), ['zapisane', 'Czytanie', 'Spacer']);
  assert.deepEqual(skrot(karta(m).otworz()), ['odczytane', 'Czytanie', 'Spacer']);
});

test('REQ-002 odmowa podaje powód, a lista i zapisane dane są bez zmian', () => {
  const m = pamiec(Z_CZYTANIEM);
  const p = karta(m);
  p.otworz();
  for (const [nazwa, blad] of [['', 'pusta'], ['   ', 'pusta'], ['czytanie', 'powtorzona'], ['  czytanie  ', 'powtorzona']]) {
    const wynik = p.dodaj(nazwa);
    assert.deepEqual([...skrot(wynik), wynik.blad], ['odmowa', 'Czytanie', blad], `„${nazwa}”`);
    assert.equal(m.tekst, Z_CZYTANIEM);
  }
});

test('REQ-007 nieudany zapis: lista to ostatni zapisany stan, a dane są bez zmian', () => {
  const m = pamiec(Z_CZYTANIEM);
  const p = karta(m);
  p.otworz();
  m.bezZapisu = true;
  assert.deepEqual(skrot(p.dodaj('Spacer')), ['niezapisane', 'Czytanie']);
  assert.equal(m.tekst, Z_CZYTANIEM);
  assert.deepEqual(skrot(p.otworz()), ['odczytane', 'Czytanie']);
});

test('REQ-007 po nieudanym zapisie to samo dodanie można powtórzyć', () => {
  const m = pamiec(Z_CZYTANIEM);
  const p = karta(m);
  p.otworz();
  m.bezZapisu = true;
  p.dodaj('Spacer');
  m.bezZapisu = false;
  assert.deepEqual(skrot(p.dodaj('Spacer')), ['zapisane', 'Czytanie', 'Spacer']);
});

test('ARCH-001 reguła 2: dodania z dwóch kart nie giną', () => {
  const m = pamiec();
  const [a, b] = [karta(m), karta(m)];
  a.otworz();
  b.otworz();
  a.dodaj('Czytanie');
  assert.deepEqual(skrot(b.dodaj('Spacer')), ['zapisane', 'Czytanie', 'Spacer']);
  assert.deepEqual(skrot(a.dodaj('Woda')), ['zapisane', 'Czytanie', 'Spacer', 'Woda']);
  assert.deepEqual(skrot(b.otworz()), ['odczytane', 'Czytanie', 'Spacer', 'Woda']);
});

test('ARCH-001 reguła 2: odmowa i nieudany zapis też widzą zmianę z drugiej karty', () => {
  const m = pamiec(Z_CZYTANIEM);
  const [a, b] = [karta(m), karta(m)];
  a.otworz();
  b.dodaj('Spacer');
  const wynik = a.dodaj('spacer');
  assert.deepEqual([...skrot(wynik), wynik.blad], ['odmowa', 'Czytanie', 'Spacer', 'powtorzona']);
  b.dodaj('Woda');
  m.bezZapisu = true;
  assert.deepEqual(skrot(a.dodaj('Rower')), ['niezapisane', 'Czytanie', 'Spacer', 'Woda']);
});

test('ARCH-001 A-4: dodanie nie kasuje pól dopisanych przez nowszą stronę', () => {
  const m = pamiec('{"wersja":1,"motyw":"ciemny","nawyki":[{"id":"a","nazwa":"Czytanie","dni":["2026-12-28"]}]}');
  const p = utworz({ magazyn: m, noweId: () => 'nowy' });
  p.otworz();
  p.dodaj('Spacer');
  assert.deepEqual(JSON.parse(m.tekst), {
    wersja: 1, motyw: 'ciemny', nawyki: [{ id: 'a', nazwa: 'Czytanie', dni: ['2026-12-28'] }, { id: 'nowy', nazwa: 'Spacer' }],
  });
});

for (const [co, zepsuj] of [
  ['dane nie są listą', (m) => { m.tekst = 'to nie jest lista'; }],
  ['pusty tekst', (m) => { m.tekst = ''; }],
  ['wyższa wersja zapisu', (m) => { m.tekst = '{"wersja":2,"nawyki":[{"id":"a","nazwa":"Czytanie"}]}'; }],
  ['odczyt kończy się błędem', (m) => { m.bezOdczytu = true; }],
]) {
  test(`REQ-009 ${co}: otwarcie i dodanie dają „nieczytelne”, a dane zostają nietknięte`, () => {
    const m = pamiec(Z_CZYTANIEM);
    zepsuj(m);
    const { tekst } = m;
    const p = karta(m);
    for (const wynik of [p.otworz(), p.dodaj('Spacer')]) assert.deepEqual([wynik.stan, wynik.lista], ['nieczytelne', null]);
    assert.equal(m.tekst, tekst);
  });

  test(`ARCH-001 reguła 3: ${co} dopiero przy dodawaniu: „nieczytelne” i nic nie jest zapisywane`, () => {
    const m = pamiec(Z_CZYTANIEM);
    const p = karta(m);
    p.otworz();
    zepsuj(m);
    const { tekst } = m;
    const wynik = p.dodaj('Spacer');
    assert.deepEqual([wynik.stan, wynik.lista], ['nieczytelne', null]);
    assert.equal(m.tekst, tekst);
  });
}

test('REQ-009 gdy odczyt znów działa, otwarcie oddaje zapisaną listę', () => {
  const m = pamiec(Z_CZYTANIEM);
  const p = karta(m);
  m.bezOdczytu = true;
  p.otworz();
  p.dodaj('Spacer');
  m.bezOdczytu = false;
  assert.deepEqual(skrot(p.otworz()), ['odczytane', 'Czytanie']);
});
