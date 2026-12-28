import { naTekst, odczytaj } from './dane.js';
import * as reguly from './lista.js';

/**
 * Kolejność działań: świeży odczyt, zmiana, zapis, dopiero potem wynik dla ekranu (ARCH-001, rozdz. 4, reguły 1–3).
 * Wynik `lista` to zawsze to, co naprawdę jest zapisane.
 */
export function utworz({ magazyn, noweId }) {
  /** Zapisany dokument albo `null`, gdy nie da się go odczytać. */
  function dokument() {
    try {
      return odczytaj(magazyn.czytaj()).dokument ?? null;
    } catch {
      return null;
    }
  }

  function zmien(regula) {
    const zapisany = dokument();
    if (!zapisany) return { stan: 'nieczytelne', lista: null };
    const { lista, blad } = regula(zapisany.nawyki);
    if (blad) return { stan: 'odmowa', lista: zapisany.nawyki, blad };
    try {
      magazyn.zapisz(naTekst({ ...zapisany, nawyki: lista }));
    } catch {
      return { stan: 'niezapisane', lista: zapisany.nawyki };
    }
    return { stan: 'zapisane', lista };
  }

  return {
    otworz() {
      const zapisany = dokument();
      return zapisany ? { stan: 'odczytane', lista: zapisany.nawyki } : { stan: 'nieczytelne', lista: null };
    },
    dodaj: (nazwa) => zmien((nawyki) => reguly.dodaj(nawyki, nazwa, noweId())),
  };
}
