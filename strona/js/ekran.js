/** Napisy na dole ekranu (REQ-008). */
export function pokazWersje(napisy) {
  const linie = napisy.nieznana ? ['wersja nieznana'] : [`wersja ${napisy.wersja}`, `paczka ${napisy.paczka}`];
  if (napisy.kandydat) linie.push('kandydat — nie wydanie');
  document.querySelector('#wersja').replaceChildren(...linie.map((tekst) => {
    const linia = document.createElement('p');
    linia.textContent = tekst;
    return linia;
  }));
}
