/** Reguły listy nawyków (REQ-001, REQ-002). Lista to tablica `{id, nazwa}`; żadna funkcja jej nie zmienia, zwraca nową. */

const LIMIT = 40;

/** Najwyżej 40 pierwszych znaków, liczonych jak w polu przeglądarki. Ikony złożonej z kilku znaków nie rozcina. */
export function ogranicz(tekst) {
  let wynik = '';
  for (const { segment } of new Intl.Segmenter('pl').segment(tekst)) {
    if (wynik.length + segment.length > LIMIT) break;
    wynik += segment;
  }
  return wynik;
}

/** „Ć” można zapisać na dwa sposoby, dlatego przed porównaniem sprowadzamy litery do jednego zapisu (próba P-6). */
const doPorownania = (nazwa) => nazwa.normalize('NFC').toLocaleLowerCase('pl');

/** Nawyk na końcu listy albo powód odmowy. */
export function dodaj(lista, nazwa, id) {
  const czysta = nazwa.trim();
  if (!czysta) return { blad: 'pusta' };
  if (lista.some((nawyk) => doPorownania(nawyk.nazwa) === doPorownania(czysta))) return { blad: 'powtorzona' };
  return { lista: [...lista, { id, nazwa: czysta }] };
}
