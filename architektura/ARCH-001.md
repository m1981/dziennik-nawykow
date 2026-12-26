# ARCH-001 — Budowa aplikacji dla listy nawyków

- Funkcja: ZAK-01
- Zakres: wydanie REL-0.1. Kolejne funkcje dopisują własne pliki architektury.

## 1. Obraz całości

Aplikacja to zwykłe pliki strony, bez serwera i bez kroku budowania. Trzy części nie znają przeglądarki i dają się sprawdzić bez niej (**logika**). Dwie rozmawiają z przeglądarką. Jedna nimi steruje.

| Moduł | Plik | Rodzaj | Za co odpowiada | Wymagania |
|---|---|---|---|---|
| lista | `strona/js/lista.js` | logika | dodanie, zmiana nazwy, usunięcie, reguły nazwy | REQ-001–REQ-004 |
| dane | `strona/js/dane.js` | logika | zamiana listy na zapisywany tekst i z powrotem, rozpoznanie nieczytelnych danych, nazwa miejsca zapisu | REQ-005, REQ-009 |
| wersja | `strona/js/wersja.js` | logika | napisy na dole ekranu z treści pliku wersji | REQ-008 |
| magazyn | `strona/js/magazyn.js` | przeglądarka | odczyt, zapis i usunięcie danych, prośba o trwałe przechowywanie | REQ-005, REQ-006, REQ-007, REQ-009 |
| ekran | `strona/js/ekran.js` | przeglądarka | pokazanie listy, pól, pytań i komunikatów; przekazanie tego, co wybrał użytkownik | REQ-001–REQ-004, REQ-007–REQ-009 |
| start | `strona/js/start.js`, `strona/index.html`, `strona/styl.css` | sterowanie | kolejność działań: odczyt, zmiana, zapis, ekran; pobranie pliku wersji | wszystkie |

Zależności idą w jedną stronę: `start` używa wszystkich pozostałych, a pozostałe nie używają siebie nawzajem. Katalog `strona/` to dokładnie zawartość paczki.

## 2. Interfejsy

Nawyk to `{id, nazwa}`. Lista to tablica nawyków w kolejności pokazywania.

| Moduł | Funkcja | Wynik |
|---|---|---|
| lista | `ogranicz(tekst)` | najwyżej 40 pierwszych znaków |
| lista | `dodaj(lista, nazwa, id)`, `zmienNazwe(lista, id, nazwa)` | `{lista}` albo `{blad}`, gdzie `blad` to `pusta` albo `powtorzona` |
| lista | `usun(lista, id)` | `{lista}` |
| dane | `odczytaj(tekst)` | `{dokument}` albo `{blad: "nieczytelne"}`; brak zapisu (`null`) daje pusty dokument |
| dane | `naTekst(dokument)`, `nazwaMiejsca(sciezkaStrony)` | tekst |
| wersja | `napisy(tresc)` | `{wersja, paczka, kandydat}` albo `{nieznana: true}` |
| magazyn | `czytaj()`, `zapisz(tekst)`, `usunWszystko()` | wartość albo wyjątek przeglądarki |
| magazyn | `poprosOTrwalosc()` | nic; błędy i odmowę pomija |
| ekran | `pokazListe(lista)`, `pokazNieczytelne()`, `pokazKomunikat(tekst)`, `zapytaj(pytanie, tak, nie)`, `pokazWersje(napisy)` | `zapytaj` zwraca prawdę tylko po wybraniu „tak” |

## 3. Decyzje, które trudno później zmienić

**A-1. Adres wydania i podglądu.** Wydanie: `https://m1981.github.io/dziennik-nawykow/app/`. Podgląd: `https://m1981.github.io/dziennik-nawykow/podglad/`. Adres bez `app/` tylko przekierowuje do wydania.
- Przeglądarka przypisuje dane do adresu, a import i eksport są na liście „nie robimy”. Zmiana adresu po starcie próby oznacza dla uczestników pustą listę.
- Katalogi leżą obok siebie, bo mechanizm pracy bez sieci (ZAK-04) uruchomiony w katalogu wyżej przejmuje też podgląd (próba P-4).

**A-2. Osobne dane podglądu.** Obie strony mają wspólną pamięć przeglądarki (próba P-2, ryzyko R-07), a paczka musi być ta sama. Dlatego miejsce zapisu ma nazwę z katalogu strony: `dziennik-nawykow/app/lista` albo `dziennik-nawykow/podglad/lista`.

**A-3. Każdy nawyk ma stały numer (`id`), niezależny od nazwy.** ZAK-02 dołączy do nawyku historię dni. Gdyby kluczem była nazwa, jej zmiana gubiłaby historię.

**A-4. Zapis jest opisany i rozszerzalny.** Zapisywany tekst to JSON: `{"wersja": 1, "nawyki": [{"id": "…", "nazwa": "…"}]}`. Aplikacja zachowuje pola, których nie zna. Dzięki temu stara strona z pamięci podręcznej nie skasuje danych dopisanych przez nowszą. Numer `wersja` rośnie tylko wtedy, gdy starsza aplikacja nie może bezpiecznie czytać zapisu.

**A-5. Dane leżą w `localStorage`.** Zapis udaje się w całości albo wcale, a lista jest mała. Większa baza przeglądarki (IndexedDB) nie chroni lepiej przed usunięciem danych przez Safari (R-02), a komplikuje każdy zapis.

## 4. Reguły działania

1. **Najpierw zapis, potem ekran.** Zmiana pojawia się na ekranie dopiero po udanym zapisie. Nieudany zapis pokazuje komunikat i nie zmienia listy (REQ-007).
2. **Każda zmiana zaczyna się od świeżego odczytu.** Przy dwóch otwartych kartach druga karta nadpisałaby inaczej zmianę pierwszej (próba P-7). Gdy inna karta zmieni listę, ekran się odświeża, chyba że użytkownik właśnie zmienia nazwę.
3. **Gdy odczyt się nie uda** przy otwarciu albo przy zmianie, aplikacja przechodzi do ekranu z REQ-009 i niczego nie zapisuje.
4. **Pytanie zamknięte inaczej niż przyciskiem „Usuń” znaczy „Anuluj”.** W Chromium działa tak zamknięcie klawiszem Esc (próba P-9). Safari nie było sprawdzane, więc aplikacja i tak kasuje poprzednią odpowiedź przed każdym pytaniem.
5. **Nazwa jest zawsze tekstem.** Trafia na ekran jako tekst, nigdy jako kod strony. Strona nie pobiera niczego spoza własnego adresu; pilnuje tego reguła zapisana w `index.html`.
6. **Porównanie nazw** pomija wielkość liter według polskich reguł i sprowadza polskie litery do jednego zapisu, bo „Ć” można zapisać na dwa sposoby (próba P-6).
7. **Prośba o trwałe przechowywanie** pada raz po każdym otwarciu strony, przy pierwszym udanym zapisie (REQ-006).
8. **Plik wersji** `wersja.json` leży obok plików paczki, poza jej skrótem: `{"commit": "…", "paczka": "…", "rodzaj": "kandydat"}` albo `"wydanie"`. Strona pobiera go z pominięciem pamięci podręcznej.

## 5. Zależności zewnętrzne

- **W aplikacji: żadnych.** Potrzebna jest przeglądarka z modułami JavaScript, oknem `dialog` i `localStorage`.
- **Narzędzia, z zablokowanymi wersjami:** Node.js (testy logiki i pokrycie), StrykerJS (mutacje), Playwright (Chromium i WebKit).
- **Usługa:** strony GitHuba przy tym repozytorium (wariant H1).

## 6. Jak każda część będzie sprawdzona

| Część | Sprawdzenie | Próg |
|---|---|---|
| lista, dane, wersja | testy w Node.js, pokrycie i mutacje | 90% linii, 60% mutantów |
| magazyn, ekran, start | Playwright w Chromium i WebKit; nieudany zapis, odczyt i odmowę podstawia test | wszystkie przechodzą |
| wydanie i podgląd | test otwiera tę samą paczkę w dwóch katalogach i sprawdza, że dane się nie mieszają | przechodzi |
| główne ścieżki | operator na iPhonie | GS-01–GS-04 |

## 7. Kolejność budowy

1. **Pusta strona z wersją pod adresem podglądu** (REQ-008). Najwcześniej sprawdza całą drogę na prawdziwym iPhonie.
2. **Dodawanie i trwałość** (REQ-001, REQ-002, REQ-005): ścieżki GS-01 i GS-03.
3. **Zmiana nazwy i usuwanie** (REQ-003, REQ-004): ścieżka GS-02.
4. **Rzadkie awarie** (REQ-006, REQ-007, REQ-009), potem kandydat na wydanie.

## 8. Znane ograniczenia

- Ikona typu 💧 liczy się w limicie 40 za co najmniej dwa znaki, tak jak liczy przeglądarka (próba P-5).
- Inne strony pod `m1981.github.io` mają tę samą pamięć przeglądarki. Mogłyby odczytać nazwy nawyków.
- Safari może usunąć dane strony nieodwiedzanej przez 7 dni używania przeglądarki (R-02). Prośba o trwałość zmniejsza ryzyko, ale go nie usuwa.
- Napis z wersją potwierdza plik wersji, a nie to, że telefon wczytał nowe pliki strony. Po publikacji podglądu trzeba odświeżyć stronę.

## 9. Próby, na których stoi ten projekt

Wykonane 2026-12-26 w Chromium 159, na próbnych stronach poza repozytorium. **Safari ani WebKit nie były sprawdzane**; zrobi to krok 1 z rozdz. 7.

| Próba | Wynik |
|---|---|
| P-1 moduły bez kroku budowania, przy zakazie obcych źródeł | działają |
| P-2 dane wydania widoczne z podglądu | tak, stąd A-2 |
| P-3 nazwa miejsca zapisu z katalogu strony | rozdziela dane, także dla adresu z `index.html` |
| P-4 mechanizm pracy bez sieci w katalogu wyżej | przejmuje podgląd; w katalogach obok siebie nie |
| P-5 limit 40 w polu | 41. znak nie wchodzi; ikona zajmuje dwa miejsca |
| P-6 „Ćwiczenia” i „ćwiczenia” w dwóch zapisach litery „Ć” | równe dopiero po sprowadzeniu do jednego zapisu |
| P-7 dwie karty | bez świeżego odczytu ginie jeden nawyk, z nim nie |
| P-8 podstawienie nieudanego zapisu, odczytu i braku prośby | możliwe z testu |
| P-9 Esc w pytaniu zadanym drugi raz, po wcześniejszym „Usuń” | nie zwraca „Usuń” |
| P-10 zmiana listy w innej karcie | druga karta dostaje o tym wiadomość |
| P-11 nazwa zawierająca kod strony | pokazana jako tekst, nic się nie uruchamia |
