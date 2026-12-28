import { nazwaMiejsca } from './dane.js';
import { podlacz, pokazWersje } from './ekran.js';
import { ogranicz } from './lista.js';
import { otworz } from './magazyn.js';
import { utworz } from './przebieg.js';
import { napisy } from './wersja.js';

podlacz({ ogranicz, ...utworz({ magazyn: otworz(nazwaMiejsca(location.pathname)), noweId: () => crypto.randomUUID() }) });

/** Treść pliku wersji albo `null`. Reszta strony na nią nie czeka. */
async function plikWersji() {
  try {
    const odpowiedz = await fetch('wersja.json');
    return odpowiedz.ok ? await odpowiedz.text() : null;
  } catch {
    return null;
  }
}

plikWersji().then((tresc) => pokazWersje(napisy(tresc)));
