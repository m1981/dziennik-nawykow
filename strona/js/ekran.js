const KANDYDAT = 'kandydat — nie wydanie';

/** Dopóki strona nie działa z plików tej paczki, nie pokazuje jej znaków (REQ-008; ARCH-001, reguła 8). */
export function pokazWersje(napisy, zgodna) {
  const linie = [];
  if (napisy.nieznana) linie.push('wersja nieznana');
  else if (zgodna) linie.push(`wersja ${napisy.wersja}`, `paczka ${napisy.paczka}`);
  if (napisy.kandydat) linie.push(KANDYDAT);
  document.querySelector('#wersja').replaceChildren(...linie.map((tekst) => {
    const linia = document.createElement('p');
    linia.textContent = tekst;
    return linia;
  }));
}
