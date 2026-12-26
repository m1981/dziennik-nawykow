# Przegląd kodu: krok 1, REQ-008 (gałąź zak-01/budowa, commit 25203fd)

**Werdykt: odrzucone.** Jedna uwaga „blokuje” (U-1). Pozostałe są „do poprawy”, z czego U-3 i U-4 trzeba zamknąć przed krokiem 2, gdy na stronie pojawi się pole.

Uruchomione: `test:logika` 7/7 (pokrycie linii 100%), `test:mutacje` 38/38 zabitych, `paczka` (skrót 3cfa4941…), testy strony w Chromium 16/16. Próby zepsucia i scenariusze: w kopii poza repozytorium.

| Plik | SHA-256 | Wynik |
|---|---|---|
| strona/index.html | 21073946d63e1808230f7b32ed88e1eea6c9d1fdfb027fb6943e73cc3ddc5807 | bez uwag |
| strona/styl.css | 591f7c653e2b90c06f3b3c84ac7fde6cb27a999ea2bd8a246589a4d8a6e12942 | bez uwag |
| strona/js/ekran.js | 1545eb110cd866a9a0058358b0419f2db95479c19db32a60bd582e3246c80f78 | bez uwag |
| strona/js/odswiez.js | 535a59ca9972d19a27123bc0411ebbdeea0b89c9b73f5469e0ed611f971dcaa8 | U-1 blokuje; U-2–U-7 |
| strona/js/start.js | 1fdbb69dcaa96bc71eb1d042cf112e651ed90b85b0708c1a9871c7a980e562bd | U-8 |
| strona/js/wersja.js | 0b2dbf1f8237b10ab27b8fbde71df091623b67af95990c463ececbd360cf5bbe | bez uwag |
| testy/logika/wersja.test.mjs | aa90df2d5eac7a862de68e796e0d5e77c857a10b6f9619e8761d6d6fd0730b8f | bez uwag |
| testy/strona/paczka.spec.js | 766ef77bb7dce367a6fe3552b8e304161d83ae5e54bf3f33ec03ea4008a61e2e | bez uwag |
| testy/strona/wersja.spec.js | 35391690fe549854b59713d20408642a07d1ca25e4dfb5657075fd1e72094b0f | U-9 |

## Odpowiedzi

**1. REQ-008, reguła 8, N-1–N-3.** Napisy, „wersja nieznana” i napis kandydata są zgodne z REQ-008. N-1 wprowadzone: wynik przychodzi przed pobieraniem plików. N-3 wprowadzone: nazwy z katalogiem, czekanie na zamknięcie pytania. N-2 wprowadzone częściowo (U-6). Reguła 8 nie jest dotrzymana w trzech miejscach: `zgodna` bywa prawdą przy starych plikach (U-1, U-2), a tekst wpisany w trakcie odświeżania ginie (U-3). Końcówki punktu 3 REQ-008 (dodanie nawyku „Czytanie”) nie da się jeszcze sprawdzić, bo listy nie ma.

**2. Złe sytuacje.** Nowe znaki przy starym kodzie: tak (U-1, U-2). Utrata tekstu: tak, od chwili gdy będzie pole (U-3). Pusta strona: tak (U-4, U-5). Odświeżania w kółko nie znalazłem: także przy pamięci zablokowanej, pełnej i przy adresie oddającym na zmianę dwie wersje jest najwyżej jedno na otwarcie.

**3. Testy.** 27 zepsuć w kopii, testy strony w Chromium. Wykryte 21, m.in.: brak czekania na pisanie, czekanie tylko raz, pominięcie treści pola, aktywnego pola albo pytania, brak porównania skrótu, brak ochrony przed drugim odświeżeniem, nazwa paczki bez katalogu, napis mimo niezgodności, pliki z pamięci podręcznej, wynik dopiero po pobraniu (N-1), paczka bez `./`. **Przepuszczone 6:** brak sprawdzenia kodu 200 (niegroźne, skrót i tak to łapie); nazwa `odswiezono` bez katalogu; odświeżanie mimo braku commita; brak ochrony przed zablokowaną pamięcią (wtedy nie ma żadnego napisu); odwrócona kolejność obu zapisów; katalog liczony z `index.html` w adresie. Testy nie obejmują też sytuacji z U-1–U-5: kod je zawiera, a wszystkie testy przechodzą.

**4. Architektura.** Zgodna: `odswiez.js` niczego nie importuje i jest wczytywany osobno przed `start.js`, `ekran` i `wersja` nie znają siebie nawzajem, interfejsy są jak w rozdz. 2, zależności zewnętrznych brak.

## Uwagi

- **U-1, blokuje. `strona/js/odswiez.js:54`.** `zgodna` porównuje tylko zapamiętaną paczkę, a nie HTML, z którego strona wstała. Kolejność: (1) wejście z odsyłacza na innej stronie, wersja 1; (2) publikacja wersji 2; (3) wejście z tego samego odsyłacza: odświeżenie, wszystko nowe; (4) trzecie wejście w ciągu 10 minut od pierwszego: HTML wersji 1, skrypty wersji 2, napis wersji 2, bez odświeżenia. Chromium trzyma stronę otwartą z obcego odsyłacza osobno; ten sam odsyłacz z własnej witryny daje całość wersji 2. To samo dzieje się pod adresem z dopiskiem, np. `?z=1`, po odświeżeniu na zwykłym adresie. Poprawka: razem z paczką zapamiętać `Last-Modified` pobranego `./` i uznawać `zgodna` tylko, gdy zgadza się z `document.lastModified` (dla odsyłacza sprawdzone w kopii, działa; czy strony GitHuba podają ten nagłówek, nie sprawdziłem).
- **U-2, do poprawy. `odswiez.js:48,54`.** Pamięć jest czytana dopiero po pobraniu pliku wersji. Dwie karty otwarte naraz po publikacji: karta B zdąży się odświeżyć i zapamiętać paczkę 2, zanim karta A dostanie plik wersji; karta A pokazuje znaki wersji 2 przy całym kodzie wersji 1. Rzadkie, stąd klasa. Poprawka: odczytać zapamiętaną paczkę na początku `sprawdz()`, przed pobraniem (sprawdzone w kopii, działa).
- **U-3, do poprawy przed krokiem 2. `odswiez.js:35–39`.** Po `location.reload()` stara strona przyjmuje pisanie, dopóki nie przyjdzie odpowiedź. Pole puste → odświeżenie rusza → użytkownik wpisuje „Czytanie” → po 4 s (wolna sieć) strona się wczytuje, pole jest puste. Poprawka: przed `location.reload()` ustawić `document.body.inert = true` (sprawdzone w kopii, pisanie nie jest wtedy możliwe).
- **U-4, do poprawy przed krokiem 2. `odswiez.js:39`.** Pliki pobrane → użytkownik pisze → sieć znika → pole się opróżnia → `reload()` zamienia działającą stronę na ekran błędu przeglądarki. Poprawka: tuż przed zapamiętaniem i odświeżeniem pobrać jeszcze raz `./`, a przy błędzie zostawić to na następne otwarcie.
- **U-5, do poprawy. `odswiez.js:24,34`.** Pliki trafiają do pamięci podręcznej pojedynczo, więc urwane pobieranie zostawia mieszankę. Publikacja → otwarcie, `start.js` się nie pobiera → ponowne otwarcie bez sieci: nowy HTML, `start.js` nie działa, stopka pusta. Bez urwanego pobierania to samo otwarcie działa. Udane otwarcie z siecią naprawia stronę; rozdz. 8 architektury zna podobne ograniczenie. Poprawka: najpierw pobrać i sprawdzić wszystko z `no-store`, a dopiero komplet pobrać z `reload`.
- **U-6, do poprawy. `odswiez.js:53`.** Warunek sprawdza tylko, czy pola są niepuste, a `wersja.js:2,15` także ich postać. Przy rodzaju „próba” albo commicie „abc” strona pokazuje „wersja nieznana” i mimo to się odświeża, wbrew N-2. `paczka.mjs` takiego pliku nie tworzy. Poprawka: w linii 53 sprawdzać te same warunki co `napisy`.
- **U-7, do poprawy. `odswiez.js:37–38`.** Gdy odmówi tylko `localStorage` (np. brak miejsca), znacznik `odswiezono` zostaje i co drugie otwarcie karty pomija próbę, a reguła 8 każe próbować przy następnym. Poprawka: przy nieudanym zapisie paczki usunąć znacznik.
- **U-8, do poprawy. `strona/js/start.js:4`.** Gdy `odswiez.js` się nie wczyta, `window.wersjaStrony` nie istnieje i `start.js` kończy się wyjątkiem, zanim uruchomi cokolwiek dalej; w kroku 2 mogłaby to być lista. Poprawka: przy braku obietnicy przyjąć `{tresc: null}` i pokazać „wersja nieznana”.
- **U-9, do poprawy. `testy/strona/wersja.spec.js:51,156,175`.** Brakuje przypadków: wejście z odsyłacza i z dopiskiem (U-1), dwie karty (U-2), pisanie w trakcie odświeżania (U-3), odczyt pamięci rzucający wyjątek, odmowa samego `localStorage`, brak commita i skrótu, adres z `index.html`. Tytuł „REQ-008, punkt 3” sugeruje pełne sprawdzenie, a nie obejmuje dodania nawyku. Poprawka: dopisać te przypadki, a dodanie nawyku w kroku 2.

## Czego nie sprawdziłem

- WebKit (PLT-B), iPhone i prawdziwe strony GitHuba. U-1–U-5 potwierdziłem tylko w Chromium; osobne trzymanie stron z obcych odsyłaczy może w Safari nie występować.
- `narzedzia/sprawdz-adres.mjs` i `testy/narzedzia/` (poza zakresem), więc kontroli po publikacji z kryterium 5 nie oceniam; `paczka.yml` tylko przeczytałem. Raportu gotowości (kryteria 3–5) jeszcze nie ma.
