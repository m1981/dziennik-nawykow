/** Komunikaty pod polem; stan bez wpisu niczego tam nie pokazuje. */
const KOMUNIKATY = {
  pusta: 'Podaj nazwę nawyku',
  powtorzona: 'Taki nawyk już jest na liście',
  niezapisane: 'Nie udało się zapisać zmian. Spróbuj ponownie.',
};

const element = (id) => document.getElementById(id);

const zTekstem = (znacznik, tekst) => {
  const nowy = document.createElement(znacznik);
  nowy.textContent = tekst;
  return nowy;
};

/** Pole dodawania zostaje na ekranie tam, gdzie było, choć lista nad nim urosła. */
export function pokazListe(lista) {
  const formularz = element('dodawanie');
  const przed = formularz.getBoundingClientRect().top;
  element('nieczytelne').textContent = '';
  element('lista').replaceChildren(...lista.map(({ nazwa }) => zTekstem('li', nazwa)));
  const pierwszyRaz = formularz.hidden;
  formularz.hidden = false;
  if (!pierwszyRaz) window.scrollBy(0, formularz.getBoundingClientRect().top - przed);
}

/** Zamiast pustej listy, która wyglądałaby jak utrata danych (REQ-009). */
export function pokazNieczytelne() {
  element('lista').replaceChildren();
  element('dodawanie').hidden = true;
  element('nieczytelne').textContent = 'Nie udało się odczytać zapisanych nawyków.';
}

export function pokazKomunikat(tekst) {
  element('komunikat').textContent = tekst;
}

/** Łączy ekran z działaniami `{ogranicz, otworz, dodaj}` i pokazuje zapisaną listę. */
export function podlacz({ ogranicz, otworz, dodaj }) {
  const pole = element('nazwa');
  const pokaz = ({ lista }) => (lista ? pokazListe(lista) : pokazNieczytelne());

  pole.addEventListener('input', (zdarzenie) => {
    pokazKomunikat('');
    // `maxlength` zatrzymuje zwykłe pisanie. Tu trafia tylko to, co przeglądarka mimo to przepuściła.
    const krotszy = ogranicz(pole.value);
    if (!zdarzenie.isComposing && krotszy !== pole.value) pole.value = krotszy;
  });

  element('dodawanie').addEventListener('submit', (zdarzenie) => {
    zdarzenie.preventDefault();
    const wynik = dodaj(ogranicz(pole.value));
    pokaz(wynik);
    pokazKomunikat(KOMUNIKATY[wynik.blad ?? wynik.stan] ?? '');
    if (wynik.stan === 'zapisane') pole.value = '';
  });

  // Po powrocie do strony lista mogła się zmienić w innej karcie (ARCH-001, rozdz. 4, reguła 2).
  document.addEventListener('visibilitychange', () => {
    if (!document.hidden) pokaz(otworz());
  });

  pokaz(otworz());
}

/** Napisy na dole ekranu (REQ-008). */
export function pokazWersje(napisy) {
  const linie = napisy.nieznana ? ['wersja nieznana'] : [`wersja ${napisy.wersja}`, `paczka ${napisy.paczka}`];
  if (napisy.kandydat) linie.push('kandydat — nie wydanie');
  element('wersja').replaceChildren(...linie.map((tekst) => zTekstem('p', tekst)));
}
