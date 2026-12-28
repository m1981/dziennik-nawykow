/** Zapis listy: `{"wersja": 1, "nawyki": [{"id", "nazwa"}]}` (ARCH-001, A-4). Nieznane pola zostają. */

const WERSJA = 1;
const NIECZYTELNE = { blad: 'nieczytelne' };

/** Miejsce zapisu ma nazwę z katalogu strony, bo wydanie i podgląd mają wspólną pamięć przeglądarki (A-2). */
export const nazwaMiejsca = (sciezkaStrony) => `${sciezkaStrony.slice(1, sciezkaStrony.lastIndexOf('/'))}/lista`;

/** `null` znaczy: nic jeszcze nie zapisano. */
export function odczytaj(tekst) {
  if (tekst === null) return { dokument: { wersja: WERSJA, nawyki: [] } };
  let dokument;
  try {
    dokument = JSON.parse(tekst);
  } catch {
    return NIECZYTELNE;
  }
  if (dokument?.wersja !== WERSJA || !Array.isArray(dokument.nawyki)) return NIECZYTELNE;
  const widziane = new Set();
  for (const nawyk of dokument.nawyki) {
    if (typeof nawyk?.nazwa !== 'string' || typeof nawyk.id !== 'string' || !nawyk.id || widziane.has(nawyk.id)) return NIECZYTELNE;
    widziane.add(nawyk.id);
  }
  return { dokument };
}

export const naTekst = (dokument) => JSON.stringify(dokument);
