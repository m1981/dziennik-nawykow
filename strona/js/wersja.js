/** Początek skrótu albo `null`, gdy to nie jest skrót tej długości. */
const poczatek = (skrot, ile) => (typeof skrot === 'string' && skrot.match(`^[0-9a-f]{${ile}}`)?.[0]) || null;

/** Napisy na dole ekranu z treści pliku wersji (REQ-008). */
export function napisy(tresc) {
  let plik = null;
  try {
    plik = JSON.parse(tresc);
  } catch {
    // Zła treść znaczy to samo co brak pliku.
  }
  const wersja = poczatek(plik?.commit, 7);
  const paczka = poczatek(plik?.paczka, 8);
  const rodzaj = plik?.rodzaj;
  if (!wersja || !paczka || (rodzaj !== 'kandydat' && rodzaj !== 'wydanie')) return { nieznana: true };
  return { wersja, paczka, kandydat: rodzaj === 'kandydat' };
}
