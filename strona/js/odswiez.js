// Plik wersji i odświeżenie po publikacji (ARCH-001, reguła 8).
// Bez importów i wczytywany osobno: ma działać także wtedy, gdy pliki z dwóch wersji nie pasują do siebie.

const katalog = location.pathname.split('/').filter((x) => x && !x.includes('.')).pop();
const PACZKA = `dziennik-nawykow/${katalog}/paczka`;
const ODSWIEZONO = `dziennik-nawykow/${katalog}/odswiezono`;

/** Przeglądarka może odmówić dostępu do pamięci; wtedy strona działa, tylko się nie odświeża. */
function probuj(dzialanie) {
  try {
    return dzialanie();
  } catch {
    return null;
  }
}

async function pobierz(sciezka, cache) {
  const odpowiedz = await fetch(sciezka, { cache });
  if (odpowiedz.status !== 200) throw new Error(`${sciezka}: ${odpowiedz.status}`);
  return odpowiedz;
}

async function pobierzOdNowa([sciezka, oczekiwany]) {
  const dane = await (await pobierz(sciezka, 'reload')).arrayBuffer();
  const skrot = [...new Uint8Array(await crypto.subtle.digest('SHA-256', dane))].map((b) => b.toString(16).padStart(2, '0')).join('');
  // Usługa stron może jeszcze oddawać stary plik.
  if (skrot !== oczekiwany) throw new Error(`${sciezka}: inny skrót`);
}

const uzytkownikDziala = () => document.querySelector('dialog[open]') !== null
  || [...document.querySelectorAll('input')].some((pole) => pole.value !== '' || pole === document.activeElement);

async function odswiez({ paczka, pliki }) {
  await Promise.all(Object.entries(pliki).map(pobierzOdNowa));
  while (uzytkownikDziala()) await new Promise((dalej) => { setTimeout(dalej, 500); });
  // Bez obu zapisów strona nie wiedziałaby po odświeżeniu, że już to zrobiła.
  sessionStorage.setItem(ODSWIEZONO, paczka);
  localStorage.setItem(PACZKA, paczka);
  location.reload();
}

async function sprawdz() {
  const dopieroOdswiezona = probuj(() => sessionStorage.getItem(ODSWIEZONO)) !== null;
  probuj(() => sessionStorage.removeItem(ODSWIEZONO));
  let tresc = null;
  let plik = null;
  try {
    tresc = await (await pobierz('wersja.json', 'no-store')).text();
    plik = JSON.parse(tresc);
  } catch {
    // Napis „wersja nieznana” wynika z treści; tu nie ma czego odświeżać.
  }
  if (!(plik?.commit && plik.paczka && plik.rodzaj && plik.pliki)) return { tresc, zgodna: true };
  if (probuj(() => localStorage.getItem(PACZKA)) === plik.paczka) return { tresc, zgodna: true };
  // Nieudane pobranie powtórzy się przy następnym otwarciu.
  if (!dopieroOdswiezona) odswiez(plik).catch(() => {});
  return { tresc, zgodna: false };
}

window.wersjaStrony = sprawdz();
