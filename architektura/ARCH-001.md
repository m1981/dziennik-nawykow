# ARCH-001 — Budowa aplikacji dla listy nawyków

- Funkcja: ZAK-01
- Zakres: wydanie REL-0.1. Kolejne funkcje dopisują własne pliki architektury.

## 1. Obraz całości

Aplikacja to zwykłe pliki strony, bez serwera i bez kroku budowania. Cztery części nie znają przeglądarki i dają się sprawdzić bez niej (**logika**). Trzy rozmawiają z przeglądarką. Jedna je łączy.

| Moduł | Plik | Rodzaj | Za co odpowiada | Wymagania |
|---|---|---|---|---|
| lista | `strona/js/lista.js` | logika | dodanie, zmiana nazwy, usunięcie, reguły nazwy | REQ-001–REQ-004 |
| dane | `strona/js/dane.js` | logika | zamiana listy na zapisywany tekst i z powrotem, rozpoznanie nieczytelnych danych, nazwa miejsca zapisu | REQ-005, REQ-009 |
| wersja | `strona/js/wersja.js` | logika | napisy na dole ekranu z treści pliku wersji | REQ-008 |
| przebieg | `strona/js/przebieg.js` | logika | kolejność działań: odczyt, zmiana, zapis, wynik; ochrona danych (rozdz. 4, reguły 1–3 i 7) | REQ-001–REQ-007, REQ-009 |
| magazyn | `strona/js/magazyn.js` | przeglądarka | odczyt, zapis i usunięcie danych, prośba o trwałe przechowywanie | REQ-005, REQ-006, REQ-007, REQ-009 |
| ekran | `strona/js/ekran.js` | przeglądarka | pokazanie listy, pól, pytań i komunikatów; przekazanie tego, co wybrał użytkownik | REQ-001–REQ-004, REQ-007–REQ-009 |
| odświeżenie | `strona/js/odswiez.js` | przeglądarka | pobranie pliku wersji; po publikacji pobranie plików od nowa i jedno odświeżenie strony (reguła 8) | REQ-008 |
| start | `strona/js/start.js`, `strona/index.html`, `strona/styl.css` | łączenie | podanie modułom siebie nawzajem | — |

Zależności idą w jedną stronę: `start` używa wszystkich pozostałych, `przebieg` używa `lista` i `dane`, a magazyn dostaje od `start`. Pozostałe nie używają siebie nawzajem. `odswiez.js` nie importuje niczego i `index.html` wczytuje go osobno, przed `start.js`. Dzięki temu działa także wtedy, gdy pliki z dwóch wersji nie pasują do siebie i `start.js` się nie uruchomi (próba P-16).

Katalog `strona/` to dokładnie zawartość paczki. Odwołania w plikach są względne (plan, kryterium 3). Strona przekierowania spod adresu bez `app/` nie należy do paczki. Publikacja podglądu nie zmienia plików w `app/`.

## 2. Interfejsy

Nawyk to `{id, nazwa}` i ewentualne pola dopisane przez późniejsze funkcje. Lista to tablica nawyków w kolejności pokazywania.

| Moduł | Funkcja | Wynik |
|---|---|---|
| lista | `ogranicz(tekst)` | najwyżej 40 pierwszych znaków, bez rozcinania ikony |
| lista | `dodaj(lista, nazwa, id)`, `zmienNazwe(lista, id, nazwa)` | `{lista}` albo `{blad}`, gdzie `blad` to `pusta` albo `powtorzona`. Najpierw usuwają spacje z początku i końca; na listę trafia nazwa bez nich. `zmienNazwe` nie porównuje nawyku z nim samym. |
| lista | `usun(lista, id)` | `{lista}` |
| dane | `odczytaj(tekst)` | `{dokument}` albo `{blad: "nieczytelne"}`; brak zapisu (`null`) daje pusty dokument |
| dane | `naTekst(dokument)`, `nazwaMiejsca(sciezkaStrony)` | tekst |
| wersja | `napisy(tresc)` | `{wersja, paczka, kandydat}` albo `{nieznana: true}`. Brak treści (`null`), zły JSON, brak commita, skrótu albo rodzaju dają `{nieznana: true}`. |
| przebieg | `utworz({magazyn, noweId})` | obiekt z `otworz()`, `dodaj(nazwa)`, `zmienNazwe(id, nazwa)`, `usun(id)`, `sprobujPonownie()`, `zacznijOdPustej()` |
| przebieg | wynik każdego z tych działań | `{stan, lista, blad}`; `stan` to `zapisane`, `odmowa`, `niezapisane`, `odczytane` albo `nieczytelne`; `lista` to zawsze ostatni zapisany stan, a przy `nieczytelne` `null`. Gdy nawyku o danym `id` już nie ma, `stan` to `odczytane`. |
| magazyn | `otworz(nazwa)` | obiekt z `czytaj()`, `zapisz(tekst)`, `usun()` (wartość albo wyjątek przeglądarki) i `poprosOTrwalosc()` (nic; błędy i odmowę pomija). Nazwę podaje `start`. Wszystkie działania na danych dotyczą tylko tego jednego miejsca. |
| ekran | `podlacz(dzialania)`, `trwaZmianaNazwy()` | `start` podaje `ogranicz` i działania z modułu `przebieg` |
| ekran | `pokazListe(lista)`, `pokazNieczytelne()`, `pokazKomunikat(tekst)`, `zapytaj(pytanie, tak, nie)`, `pokazWersje(napisy, zgodna)` | `zapytaj` zwraca prawdę tylko po wybraniu „tak” |
| odświeżenie | `window.wersjaStrony` | obietnica `{tresc, zgodna}`: treść pliku wersji albo `null` i to, czy strona działa z plików tej paczki |

Po `zapisane` pole dodawania jest czyszczone, a pole zmiany nazwy zamykane. Po `odmowa` tekst zostaje w polu. Po `niezapisane` pole dodawania zachowuje tekst, a pole zmiany nazwy się zamyka. `pokazListe` nie zmienia tekstu w polu dodawania; zostaje on także przy `nieczytelne`, do udanego odczytu. Komunikat znika przy zmianie tekstu w polu i na początku następnego działania. W trakcie zmiany nazwy dotychczasowa nazwa jest nadal widoczna na liście (REQ-003, punkt 5), a ponowne „Zmień nazwę” zaczyna od bieżącej nazwy.

## 3. Decyzje, które trudno później zmienić

**A-1. Adres wydania i podglądu.** Wydanie: `https://m1981.github.io/dziennik-nawykow/app/`. Podgląd: `https://m1981.github.io/dziennik-nawykow/podglad/`. Adres bez `app/` tylko przekierowuje do wydania.
- Przeglądarka przypisuje dane do adresu, a import i eksport są na liście „nie robimy”. Zmiana adresu, nazwy konta albo nazwy repozytorium po starcie próby oznacza dla uczestników pustą listę.
- Katalogi leżą obok siebie, bo mechanizm pracy bez sieci (ZAK-04) uruchomiony w katalogu wyżej przejmuje też podgląd (próba P-4).

**A-2. Osobne dane podglądu.** Obie strony mają wspólną pamięć przeglądarki (próba P-2, ryzyko R-07), a paczka musi być ta sama. Dlatego miejsce zapisu ma nazwę z katalogu strony: `dziennik-nawykow/app/lista` albo `dziennik-nawykow/podglad/lista`. W ZAK-04 tak samo nazywana jest pamięć podręczna: nazwa zaczyna się od katalogu strony, a strona czyta i usuwa tylko własną.

**A-3. Każdy nawyk ma stały identyfikator (`id`), niezależny od nazwy.** ZAK-02 dołączy do nawyku historię dni. Gdyby kluczem była nazwa, jej zmiana gubiłaby historię. `id` to losowy tekst z `crypto.randomUUID()`, nadawany przy dodaniu. Nigdy nie jest używany ponownie.

**A-4. Zapis jest opisany i rozszerzalny.** Zapisywany tekst to JSON: `{"wersja": 1, "nawyki": [{"id": "…", "nazwa": "…"}]}`. Zapis jest czytelny, gdy jest poprawnym JSON-em, `wersja` równa się 1, `nawyki` to tablica, a każdy nawyk ma tekst `nazwa` i niepusty, niepowtórzony tekst `id`. Wszystko inne, także pusty tekst i wyższa `wersja`, to `nieczytelne` (REQ-009). Funkcje modułu `lista` i `naTekst` zachowują nieznane pola dokumentu i nawyku; sprawdza to test. Dzięki temu stara strona z pamięci podręcznej nie skasuje danych dopisanych przez nowszą. Numer `wersja` rośnie tylko wtedy, gdy starsza aplikacja nie może bezpiecznie czytać zapisu.

**A-5. Dane leżą w `localStorage`.** Zapis udaje się w całości albo wcale, a lista jest mała. Większa baza przeglądarki (IndexedDB) nie chroni lepiej przed usunięciem danych przez Safari (R-02), a komplikuje każdy zapis. Zmiana miejsca zapisu po starcie próby wymaga przeniesienia danych przy pierwszym otwarciu nowej wersji. Zapis tuż przed zamknięciem Safari sprawdza GS-03 na iPhonie.

## 4. Reguły działania

1. **Najpierw zapis, potem ekran.** Zmiana pojawia się na ekranie dopiero po udanym zapisie. Nieudany zapis pokazuje komunikat i nie zmienia listy (REQ-007).
2. **Każda zmiana zaczyna się od świeżego odczytu.** Przy dwóch otwartych kartach druga karta nadpisałaby inaczej zmianę pierwszej (próba P-7). Lista odświeża się też, gdy użytkownik wraca do strony, chyba że `trwaZmianaNazwy()`; powrót i „Anuluj” wywołują `otworz()`. Na wiadomości między kartami projekt nie polega, bo WebKit ich w próbie nie przekazał (P-10). Gdy nawyku o danym `id` już nie ma, `zmienNazwe` i `usun` zwracają listę bez zmian, a ekran pokazuje listę odczytaną. Po zakończeniu albo anulowaniu zmiany nazwy ekran pokazuje świeżo odczytaną listę. Przed usunięciem nieczytelnych danych aplikacja czyta je jeszcze raz; jeśli odczyt się uda, pokazuje listę i niczego nie usuwa.
3. **Gdy odczyt się nie uda** przy otwarciu albo przy zmianie, aplikacja przechodzi do ekranu z REQ-009 i niczego nie zapisuje. Nieudane usunięcie nieczytelnych danych zostawia ten ekran.
4. **Pytanie zamknięte inaczej niż przyciskiem „Usuń” znaczy „Anuluj”.** Aplikacja kasuje poprzednią odpowiedź okna przed każdym pytaniem (próba P-9).
5. **Nazwa jest zawsze tekstem.** Trafia na ekran jako tekst, nigdy jako kod strony. Strona nie pobiera niczego spoza własnego adresu; pilnuje tego reguła zapisana w `index.html`.
6. **Porównanie nazw** pomija wielkość liter według polskich reguł i sprowadza polskie litery do jednego zapisu, bo „Ć” można zapisać na dwa sposoby (próba P-6).
7. **Prośba o trwałe przechowywanie** pada raz po każdym otwarciu strony, przy pierwszym zapisie, także nieudanym (REQ-006).
8. **Plik wersji i odświeżenie po publikacji** (próby P-15–P-19). `wersja.json` leży obok plików paczki, poza jej skrótem: `{"commit": "…", "paczka": "…", "rodzaj": "kandydat" albo "wydanie", "pliki": {"ścieżka": "SHA-256"}}`. `pliki` zawiera też adres samej strony (`./`).
   - Lista nie czeka na plik wersji. `odswiez.js` pobiera go z pominięciem pamięci podręcznej.
   - Strona pamięta w miejscu `dziennik-nawykow/<katalog>/paczka`, którą paczkę ostatnio pobrała i sprawdziła. Gdy plik wersji podaje inną albo pamięci nie ma, strona pobiera wszystkie `pliki` od nowa. Jeśli każda odpowiedź ma kod 200 i skrót z pliku wersji, zapamiętuje paczkę i odświeża się raz.
   - Odświeżenie czeka, dopóki któreś pole ma treść albo użytkownik w nim pisze.
   - Gdy pobranie albo zapamiętanie się nie uda, odświeżenia nie ma, a próba powtarza się przy następnym otwarciu. Strona nigdy nie odświeża się dwa razy z rzędu.
   - `zgodna` jest prawdą, gdy zapamiętana paczka jest tą z pliku wersji. Do tego czasu strona nie pokazuje „wersja” ani „paczka”, tylko sam napis „kandydat — nie wydanie”, jeśli plik wersji tak mówi. Dzięki temu nowe znaki nie stoją przy starym kodzie (plan, kryterium 5).
   - Gdy w pliku wersji brakuje tylko `pliki`, `zgodna` jest prawdą i odświeżenia nie ma.
9. **Oba pola mają limit przeglądarki** (`maxlength`), więc znak ponad limit jest odrzucany także w środku tekstu. Gdy tekst mimo to jest za długi, bo przeglądarka inaczej liczy ikony, `ekran` stosuje `ogranicz`, które nie rozcina ikony.

## 5. Zależności zewnętrzne

- **W aplikacji: żadnych.** Potrzebna jest przeglądarka z modułami JavaScript, oknem `dialog` i `localStorage`.
- **Narzędzia, z zablokowanymi wersjami:** Node.js (testy logiki i pokrycie), StrykerJS (mutacje), Playwright (Chromium i WebKit).
- **Usługa:** strony GitHuba przy tym repozytorium (wariant H1), publikowane przez CI, a nie wprost z gałęzi `main`.

## 6. Jak każda część będzie sprawdzona

| Część | Sprawdzenie | Próg |
|---|---|---|
| lista, dane, wersja, przebieg | testy w Node.js, pokrycie i mutacje; `przebieg` z podstawionym magazynem, także takim, który odmawia | 90% linii, 60% mutantów |
| magazyn, ekran, odświeżenie, start | Playwright w Chromium i WebKit; nieudany zapis, odczyt i odmowę podstawia test | wszystkie przechodzą |
| wydanie i podgląd | test otwiera tę samą paczkę w dwóch katalogach i sprawdza, że dane się nie mieszają | przechodzi |
| stara paczka w pamięci podręcznej | test podmienia paczkę i plik wersji pod tym samym adresem, gdy pamięć podręczna jest jeszcze ważna, po czym otwiera stronę; nowy napis nigdy nie stoi przy starych plikach. Nowa paczka zmienia nazwę importowanej funkcji | przechodzi na obu platformach |
| główne ścieżki | operator na iPhonie | GS-01–GS-04 |

## 7. Kolejność budowy

0. **Przed zatwierdzeniem tego pliku** (plan, rozdz. 8): pusta strona przechodzi złożenie paczki, testy w Chromium i WebKit oraz publikację pod adresem podglądu, a operator otwiera ją na iPhonie. Próby z rozdz. 9 są powtórzone w WebKit.
1. **Napis z wersją** pod adresem podglądu (REQ-008).
2. **Dodawanie i trwałość** (REQ-001, REQ-002, REQ-005): ścieżki GS-01 i GS-03.
3. **Zmiana nazwy i usuwanie** (REQ-003, REQ-004): ścieżka GS-02.
4. **Rzadkie awarie** (REQ-006, REQ-007, REQ-009), potem kandydat na wydanie.

## 8. Znane ograniczenia

- Ikona typu 💧 liczy się w limicie 40 za co najmniej dwa znaki, w obu silnikach (próba P-5).
- Inne strony pod `m1981.github.io` mają tę samą pamięć przeglądarki. Mogłyby odczytać nazwy nawyków.
- Safari może usunąć dane strony nieodwiedzanej przez 7 dni używania przeglądarki (R-02). Prośba o trwałość zmniejsza ryzyko, ale go nie usuwa.
- Tuż po publikacji adres może jeszcze oddawać część starych plików. Strona może się wtedy nie uruchomić; pomaga ponowne otwarcie po kilku minutach (próba P-16).
- Pierwsze otwarcie i pierwsze otwarcie po każdej publikacji wczytują stronę dwa razy.

## 9. Próby, na których stoi ten projekt

Testy w `testy/silniki/`, uruchomione w CI w Chromium (PLT-A) i WebKit 27.2 (PLT-B): 36 z 36 przechodzi, przebieg 52016856231. WebKit w CI to nie Safari na telefonie. Reguły 8 nie sprawdzono jeszcze na stronach GitHuba ani na iPhonie; robi to krok 1, dwiema publikacjami w odstępie krótszym niż 10 minut.

| Próba | Wynik |
|---|---|
| P-1 moduły bez kroku budowania, przy zakazie obcych źródeł | działają, obce źródło jest zablokowane |
| P-2, P-3 dane wydania widoczne z podglądu; nazwa z katalogu strony | widoczne, stąd A-2; nazwa je rozdziela |
| P-4 mechanizm pracy bez sieci w katalogu wyżej | przejmuje podgląd; w katalogach obok siebie nie |
| P-5 limit 40 w polu | 41. znak nie wchodzi na końcu ani w środku; ikona zajmuje dwa miejsca |
| P-6 „Ćwiczenia” i „ćwiczenia” w dwóch zapisach litery „Ć” | równe dopiero po sprowadzeniu do jednego zapisu |
| P-7 dwie karty ze świeżym odczytem | żaden nawyk nie ginie |
| P-8 podstawienie nieudanego zapisu, odczytu, odmowy i braku prośby | możliwe z testu |
| P-9 Esc w pytaniu zadanym po wcześniejszym „Usuń” | nie znaczy „Usuń” |
| P-10 wiadomość o zmianie w innej karcie | Chromium przekazuje, WebKit nie |
| P-11 nazwa zawierająca kod strony | pokazana jako tekst |
| P-12 dane po zamknięciu strony i otwarciu nowej | zostają |
| P-13 losowy identyfikator | dostępny |
| P-14 nowa wersja przy ważnej pamięci podręcznej, bez samoodświeżania | WebKit pokazał nowy napis przy starym kodzie; nowe okno prywatne zawsze widzi całość |
| P-15 to samo z samoodświeżaniem: pierwsze otwarcie i dwie publikacje | napis i kod zgodne; jedno odświeżenie na paczkę, potem żadnego |
| P-16 pliki z dwóch wersji, które do siebie nie pasują | `start.js` nie działa, `odswiez.js` tak; po pełnej publikacji strona wraca do zgodnej całości |
| P-17 plik wersji już nowy, pozostałe pliki jeszcze stare | stara strona działa, bez napisu i bez odświeżania |
| P-18 użytkownik pisze, gdy przychodzi nowa paczka | tekst zostaje; odświeżenie dopiero po opróżnieniu pola |
| P-19 paczki nie da się zapamiętać; adres oddaje na zmianę dwie wersje | brak odświeżania w kółko |
