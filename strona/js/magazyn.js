/** Jedno miejsce w pamięci przeglądarki. Błędów nie łapie: o tym, co znaczą, decyduje `przebieg`. */
export const otworz = (nazwa) => ({
  czytaj: () => localStorage.getItem(nazwa),
  zapisz: (tekst) => localStorage.setItem(nazwa, tekst),
});
