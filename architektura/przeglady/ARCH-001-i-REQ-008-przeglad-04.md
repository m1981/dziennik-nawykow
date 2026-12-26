# Przegląd, runda 2: ARCH-001 i REQ-008 bez samoodświeżania (commit 6f5fed8)

**Projekt (ARCH-001): zweryfikowane. Kod: zweryfikowane.** Uwag „blokuje” nie ma. W-1 i W-2 trzeba zamknąć przed bramką 4, bo dotyczą wiarygodności słowa „ZGODNE”.

Uruchomione: logika 6/6 (linie 100%), mutacje 38/38, narzędzia 5/5, strona w Chromium 8/8. Zepsucia i symulacje: w kopii `/tmp/recenzja2-4Moc/k`.

| Plik | SHA-256 | Wynik |
|---|---|---|
| architektura/ARCH-001.md | fceacb6aa1c86c09f7aa2a0471ae3520e0df33214c22f90d7a2803204f0a387c | zweryfikowane; W-5, W-6 |
| strona/index.html | e7e884cdc9fc8801ed5733234b6c6cff5ef49dbecf6dc3dd854eb18524810455 | zweryfikowane; W-7 |
| strona/styl.css | 591f7c653e2b90c06f3b3c84ac7fde6cb27a999ea2bd8a246589a4d8a6e12942 | zweryfikowane |
| strona/js/ekran.js | c7d322b8480080788647740e8abb26178210239f21f647b6ac589b8167aea514 | zweryfikowane |
| strona/js/start.js | 48605922c78e63d690ef06b1104bdaf880df7f8e6baba2717c4eca4c37e9918c | zweryfikowane |
| strona/js/wersja.js | 0b2dbf1f8237b10ab27b8fbde71df091623b67af95990c463ececbd360cf5bbe | zweryfikowane |
| narzedzia/sprawdz-adres.mjs | 883a144549be8b0dde4a7693dafed1cbfc64f6fb26fa91fbd7148ea0b6673d37 | W-1–W-3 |
| .github/workflows/paczka.yml | dc9c999f98634cadc0532bf7a513d00dace5625cc63cdb633d2b65ce3a49343f | W-4 |

## Odpowiedzi

**1. ARCH-001.** Spójny z REQ-008 i kryterium 5; podpisu nic nie blokuje. Śladów usuniętego mechanizmu nie ma: moduł, `window.wersjaStrony`, `zgodna`, pole `pliki` i próby P-16–P-19 zniknęły, a odwołania prowadzą do istniejących miejsc. Operator podpisem przyjmuje jedno zawężenie: zgodne znaki dowodzą nowej wersji tylko wtedy, gdy otworzył link od nowa po „ZGODNE”. Przywrócona karta może pokazać nowe znaki przy starym kodzie (rozdz. 8), choć plan pisze ogólnie, że porównanie „wykrywa starą wersję na telefonie”.

**2. Kod strony.** Spełnia REQ-008 bez części o nawyku „Czytanie”. Sześć zepsuć napisu i pobierania (kod odpowiedzi, błąd sieci, napis kandydata, „wersja nieznana”, adres bezwzględny) testy wykryły.

**3. `sprawdz-adres.mjs`.** Różnicę w treści, którą samo pobierze, wykryje zawsze, a przy braku `max-age`, błędzie sieci lub ważności ponad 870 s odmówi. Fałszywe „ZGODNE” jest możliwe w dwóch sytuacjach, obie odtworzone na serwerze próbnym (W-1, W-2). Czy strony GitHuba się tak zachowują, nie wiem.

**4. Uwagi z rundy 1.** U-1: zamknięta dla operatora przez odczekanie; dla użytkowników zostaje jako znane ograniczenie do 10 minut. U-2–U-8: zamknięte, kodu, którego dotyczyły, już nie ma. U-9: otwarta tylko w części o dodaniu nawyku (krok 2, zapisane w nagłówku testu).

## Uwagi (wszystkie „do poprawy”)

- **W-1. `sprawdz-adres.mjs:13,38`.** `cache: 'no-store'` w Node.js wysyła nagłówek `Cache-Control: no-cache`, którego przeglądarka przy zwykłym wejściu nie wysyła. Jeśli pośrednik usługi go uwzględnia, CI widzi nową paczkę, a przeglądarki starą; w symulacji skrypt powiedział „ZGODNE”, choć zwykłe prośby do końca dostawały stare pliki. Gdyby GitHub tak działał, uwaga blokuje. Poprawka: usunąć tę opcję, bo Node.js i tak nie trzyma kopii.
- **W-2. `sprawdz-adres.mjs:62–63`.** Porównania są dwa, na początku i na końcu czekania. Gdy adres w środku odda na chwilę starą treść, pobrana wtedy kopia może być jeszcze ważna przy „ZGODNE” (chyba że usługa podaje jej wiek w nagłówku `Age`). Poprawka: porównywać co 30 s i liczyć czas od ostatniej niezgodności.
- **W-3. `testy/narzedzia/paczka.test.mjs`.** Części uruchamianej w CI (linie 46–66) nie sprawdza żaden test: przeszło 5 z 5 zepsuć, w tym usunięcie czekania, drugiego porównania i zakończenia błędem przy „NIEZGODNE”. Poprawka: wydzielić ją do funkcji z podstawianym zegarem i sprawdzić te przypadki.
- **W-4. `paczka.yml:60`.** Skrypt sprawdzający pochodzi z publikowanego commita. Ponowna publikacja 25203fd użyje starego skryptu, który mówi „ZGODNE” bez czekania. Poprawka: w zadaniu `podglad` pobierać narzędzia z `github.sha`.
- **W-5. `ARCH-001.md:102`.** Mieszanka wersji powstaje także bez ręcznego odświeżenia: w Chromium po wejściu z odsyłacza na innej stronie (nowy HTML, stary `start.js`), a w WebKit pokazuje to P-14. Poprawka: napisać „albo na mieszance starych i nowych, np. po ręcznym odświeżeniu lub wejściu z odsyłacza”.
- **W-6. `ARCH-001.md:107`.** Zniknęło zdanie, że reguły 8 nie sprawdzono na stronach GitHuba ani na iPhonie, a wyniku takiego sprawdzenia nie ma. Poprawka: przywrócić je z krokiem 1 jako miejscem sprawdzenia albo podać przebieg.
- **W-7. `strona/index.html:6`.** Usunięcie zakazu obcych źródeł (reguła 5) przechodzi testy; P-1 sprawdza własny HTML, nie paczkę. Poprawka: w `paczka.spec.js` sprawdzić, że prośba pod obcy adres jest zablokowana.

**Nie sprawdziłem:** WebKit i iPhone'a (P-14, P-15 znam z kodu i podanego wyniku CI, przebiegu nie otwierałem), prawdziwych stron GitHuba i ich nagłówków, pozostałych prób i workflow.
