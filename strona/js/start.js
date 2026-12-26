import { pokazWersje } from './ekran.js';
import { napisy } from './wersja.js';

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
