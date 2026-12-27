# Przegląd nr 1 — ARCH-001 (funkcja ZAK-01)

- Plik: `architektura/ARCH-001.md`. Data: 2026-12-26. Commit: `eacc6bf` (potwierdzony; pliki bez zmian względem niego).
- Czytano w całości: pliki z tabeli poniżej i zlecenie `harness/zlecenia/ARCH.md`. Z reszty repozytorium widziano tylko nazwy plików.
- **Werdykt pliku: `odrzucone`** — jedna uwaga „blokuje” (U-01). Podział na moduły jest dobry i zostaje; poprawki dotyczą reguł i interfejsów.

| Plik | SHA-256 | Wynik |
|---|---|---|
| `architektura/ARCH-001.md` | `c231d0c32adead2fd51db5bf6246545ab0db5fe4ed92bfa561cbe44f156aca1b` | zgodny; **odrzucone** |
| `wymagania/ZAK-01/REQ-001.md` | `3ba86848a29a503a20f480e43ba51cdda48410c9996afb4ec80c23f2cd6e5e4d` | zgodny |
| `wymagania/ZAK-01/REQ-002.md` | `e7b83084ce692608a820d22d8053b5f9e636011fe3b7f16b99fd63c5a08b4645` | zgodny |
| `wymagania/ZAK-01/REQ-003.md` | `79243c343f26c10b97521829711a23c341adf817fab8fc01761f1d6f5d4ddecc` | zgodny |
| `wymagania/ZAK-01/REQ-004.md` | `f6cb55f85a20d9f5a1b5c06a5d7709a044b55447e41c9582892431e05fd70f37` | zgodny |
| `wymagania/ZAK-01/REQ-005.md` | `3ade20ea78f7294566b75a51243640f4f09082c6c71105aa51167440c7512cf5` | zgodny |
| `wymagania/ZAK-01/REQ-006.md` | `2235ca19e86a293823443c999ab1acadbb255ec839aab89e4e6519b718a3dbb8` | zgodny |
| `wymagania/ZAK-01/REQ-007.md` | `7d7fe040a2e7e8ba286954efcb4898bbb092b2f40ea049ab54f2b2a5980b9961` | zgodny |
| `wymagania/ZAK-01/REQ-008.md` | `a764f0085950d25091d9dcc1bcd3501b37f45e059d97c84c3932106d1814779e` | zgodny |
| `wymagania/ZAK-01/REQ-009.md` | `688647bc7c6f9a0b3e919f7ac6bb63227e3b43e550dd45c7a753bce16718d122` | zgodny |
| `wymagania/ZAK-01/SCIEZKI.md` | `8ec7d05b3b0e1412db5c627a646af88e1df1d3b6352c1ada6b298d8cc4b204c8` | zgodny |
| `plan/PLAN.md` | `f3a0e434f1239890f3b09656760d5a95dcf68f862d80d483b75b60d2ac1410ad` | zgodny |
| `plan/BRAMKA-1.md` | `abb2ec83317552d0967076b7fc1a4a37eedad7cfa1e7a39fe6bfbf0a405aa83c` | zgodny |

## Pokrycie (przejście „na sucho”)

| Wymaganie | Moduł i reguła | Werdykt |
|---|---|---|
| REQ-001 | lista `dodaj`; ekran; start (reguła 1) | częściowo: nie ma czym wyczyścić pola ani przekazać „Dodaj” (U-03), nie wiadomo, skąd `id` (U-05) |
| REQ-002, pkt 1–6 | lista `ogranicz`, `dodaj`; reguła 6 | pkt 4 i 6 tak; pkt 2 zależy od U-09, pkt 1, 3 i 5 od U-03 i U-10 |
| REQ-003, pkt 1–7 | lista `zmienNazwe`; ekran | częściowo: brak stanu „trwa zmiana nazwy” (U-03) i wyniku dla nieistniejącego nawyku (U-06) |
| REQ-004, pkt 1–3 | lista `usun`; ekran `zapytaj`; reguła 4 | tak, po U-03 |
| REQ-005 | dane, magazyn; reguły 1–2; A-4, A-5 | tak, po U-02 i U-04 |
| REQ-006 | magazyn `poprosOTrwalosc`; reguła 7 | tak (zob. W-02) |
| REQ-007 | magazyn `zapisz`; reguła 1 | dodanie i usunięcie tak; po nieudanej zmianie nazwy nie wiadomo, co z polem (U-03) |
| REQ-008, pkt 1–3 | wersja `napisy`; reguła 8 | wykonalne po U-10; cel porównania z planu niespełniony (U-01) |
| REQ-009, pkt 1–6 | dane `odczytaj`; magazyn; reguły 3–4 | pkt 1–4 zależą od U-02 i U-04, pkt 5–6 tak |
| GS-01–GS-03 | jak wyżej | przechodzą po U-02 i U-03 |
| GS-04 | jak REQ-008 | przechodzi także wtedy, gdy telefon ma stary kod (U-01) |
| Plan: progi (rozdz. 6), „nie robimy”, platformy | rozdz. 5 i 6 | zgodne |

## Uwagi
**U-01 (blokuje). Napis z wersją ukrywa starą stronę, choć według planu ma ją wykrywać.** Plan, kryterium 5: porównanie znaków przez operatora „wykrywa starą wersję na telefonie”. Reguła 8 pobiera plik wersji z pominięciem pamięci podręcznej, a pliki strony idą przez nią. Tuż po publikacji poprawki operator może więc zobaczyć nowe znaki przy starym kodzie i podpisać bramkę 4 dla paczki, której nie sprawdził. Rozdz. 8 to przyznaje, ale nie nazywa sprzecznością z planem. Zatwierdzona architektura nie zmienia planu. Brzmienie:
- Rozdz. 4, reguła 8, ostatnie zdanie: „Strona pobiera go tak samo jak pozostałe pliki, przez zwykłą pamięć podręczną, żeby stare pliki pokazywały starą wersję (plan, kryterium 5).”
- Rozdz. 6, nowy wiersz: „stara paczka w pamięci podręcznej | test podmienia paczkę i plik wersji pod tym samym adresem, gdy pamięć podręczna jest jeszcze ważna, po czym otwiera i odświeża stronę; nowy napis nigdy nie stoi przy starych plikach | przechodzi na obu platformach”.
- Rozdz. 8, ostatni punkt: „Napis z wersją pochodzi z osobnego pliku. Jego zgodność z wczytanymi plikami sprawdza test z rozdz. 6; jeśli nie przejdzie, trzeba ponownie otworzyć plan (kryterium 5).”

**U-02 (do poprawy). Magazyn nie wie, gdzie zapisywać, a `usunWszystko` może skasować dane wydania.** Nazwę miejsca liczy `dane`, magazyn go nie używa, a jego funkcje nie mają parametru. „Wszystko” w pamięci wspólnej dla `m1981.github.io` to także druga strona (A-2). Nie ma też funkcji, która zgłasza zmianę w innej karcie (reguła 2). Brzmienie wiersza w rozdz. 2: „magazyn | `otworz(nazwa)` | obiekt z `czytaj()`, `zapisz(tekst)`, `usun()` (wartość albo wyjątek przeglądarki) i `poZmianieWInnejKarcie(funkcja)`. Nazwę podaje `start`. Wszystkie działania dotyczą tylko tego jednego miejsca. Wyjątek z `usun()` zostawia ekran z REQ-009.”

**U-03 (do poprawy). Ekran nie ma jak przekazać wyboru użytkownika ani stanu pól.** Rozdz. 2 podaje tylko pokazywanie. Brakuje działań, czyszczenia i zachowania pola oraz wiadomości, że trwa zmiana nazwy (potrzebuje jej reguła 2). `ekran` nie ma też dostępu do `ogranicz`. Brzmienie, dopisać w rozdz. 2:
- „ekran | `podlacz(dzialania)`, `trwaZmianaNazwy()` | `start` podaje `ogranicz`, `dodaj(nazwa)`, `zmienNazwe(id, nazwa)`, `usun(id)`, `sprobujPonownie()`, `zacznijOdPustej()`; `dodaj` i `zmienNazwe` zwracają `zapisane`, `odmowa` albo `niezapisane`.”
- „Po `zapisane` pole dodawania jest czyszczone, a pole zmiany nazwy zamykane. Po `odmowa` tekst zostaje w polu. Po `niezapisane` pole dodawania zachowuje tekst, a pole zmiany nazwy się zamyka. `pokazListe` nie zmienia tekstu w polu dodawania. Komunikat znika przy zmianie tekstu w polu i na początku następnego działania. W trakcie zmiany nazwy dotychczasowa nazwa jest nadal widoczna na liście (REQ-003, punkt 5), a ponowne „Zmień nazwę” zaczyna od bieżącej nazwy.”

**U-04 (do poprawy). Ukryty wybór: co jest „nieczytelne” i co robi stara aplikacja z nowszym zapisem.** A-4 zapowiada wzrost numeru `wersja`, ale nie mówi, co wydanie REL-0.1 zrobi z wyższym; po wydaniu nie da się tego zmienić na telefonach ze starą stroną. Nawyk opisany jako `{id, nazwa}` nie pokazuje też, że `zmienNazwe` zachowuje obce pola. Brzmienie, dopisać do A-4: „Zapis jest czytelny, gdy jest poprawnym JSON-em, `wersja` równa się 1, `nawyki` to tablica, a każdy nawyk ma tekst `nazwa` i niepusty, niepowtórzony tekst `id`. Wszystko inne, także pusty tekst i wyższa `wersja`, to `nieczytelne` (REQ-009). Funkcje modułu `lista` i `naTekst` zachowują nieznane pola dokumentu i nawyku; sprawdza to test.”

**U-05 (do poprawy). Nie wiadomo, kto i jak nadaje `id`.** A-3 mówi o „numerze”, A-4 pokazuje tekst. Kolejny numer mógłby wrócić po usunięciu nawyku i przejąć jego historię z ZAK-02. Brzmienie, dopisać do A-3: „`id` to losowy tekst z `crypto.randomUUID()`, nadawany przez `start` przy dodaniu. Nigdy nie jest używany ponownie.”

**U-06 (do poprawy). Reguła 2 nie obejmuje trzech przypadków z dwiema kartami.** Karta A zmienia nazwę nawyku usuniętego w karcie B: brak wyniku. Po „Anuluj” karta A pokazuje starą listę. „Usuń” z REQ-009 może skasować dobrą listę zapisaną tymczasem w karcie B. Brzmienie, dopisać do reguły 2: „Gdy nawyku o danym `id` już nie ma, `zmienNazwe` i `usun` zwracają listę bez zmian, a ekran pokazuje listę odczytaną. Po zakończeniu albo anulowaniu zmiany nazwy ekran pokazuje świeżo odczytaną listę. Przed usunięciem nieczytelnych danych aplikacja czyta je jeszcze raz; jeśli odczyt się uda, pokazuje listę i niczego nie usuwa.”

**U-07 (do poprawy). R-07 spełnione w części.** Plan żąda od tej architektury osobnych nazw danych **i pamięci podręcznej**; A-2 mówi tylko o danych. Brzmienie, dopisać do A-2: „W ZAK-04 tak samo nazywana jest pamięć podręczna: nazwa zaczyna się od katalogu strony, a strona czyta i usuwa tylko własną.”

**U-08 (do poprawy). Kolejność sprzeczna z planem, a trudne wybory bez próby w Safari.** Plan, rozdz. 8: paczka, testy na obu platformach i adres podglądu mają działać na pustej stronie **przed zatwierdzeniem architektury**. Rozdz. 7 i 9 odkładają to na krok 1, po zatwierdzeniu. A-1, A-2 i A-5 stoją więc na samym Chromium, a jedyny prawdziwy telefon to iPhone. A-5 nie ma żadnej próby ani opisu skutku zmiany. Brzmienie:
- Rozdz. 7, przed krokiem 1: „0. **Przed zatwierdzeniem tego pliku** (plan, rozdz. 8): pusta strona przechodzi złożenie paczki, testy w Chromium i WebKit oraz publikację pod adresem podglądu, a operator otwiera ją na iPhonie. Próby P-1, P-3, P-5 i P-7–P-10 są powtórzone w WebKit.” W rozdz. 9 zamiast „krok 1”: „krok 0”.
- A-5, dopisać: „Zmiana miejsca zapisu po starcie próby wymaga przeniesienia danych przy pierwszym otwarciu nowej wersji. Zapis tuż przed zamknięciem Safari sprawdza GS-03 na iPhonie.”

**U-09 (do poprawy). Limit 40: `ogranicz` nie wystarcza do REQ-002, a P-5 mówi tylko o Chromium.** W pełnym polu znak wpisany w środku zostaje, a wypada ostatni; REQ-002 każe odrzucić znak wpisywany. Obcięcie po 40 jednostkach może też rozciąć ikonę na pół (oba sprawdzone w Node.js). Rozdz. 8 („tak jak liczy przeglądarka”) uogólnia próbę z jednego silnika. Brzmienie, dopisać regułę 9: „Oba pola mają limit przeglądarki (`maxlength`), więc znak ponad limit jest odrzucany także w środku tekstu. Gdy tekst mimo to jest za długi, bo przeglądarka inaczej liczy ikony, `ekran` stosuje `ogranicz`, które nie rozcina ikony.” W rozdz. 8 zamiast „tak jak liczy przeglądarka”: „tak jak liczy Chromium”.

**U-10 (do poprawy). Zdania wymagań i planu bez zapisanej reguły.** Brzmienie:
- Rozdz. 2, `dodaj` i `zmienNazwe`: „Najpierw usuwają spacje z początku i końca; na listę trafia nazwa bez nich. `zmienNazwe` nie porównuje nawyku z nim samym.”
- Rozdz. 2, `napisy(tresc)`: „Brak treści (`null`), zły JSON, brak commita, skrótu albo rodzaju dają `{nieznana: true}`.” Reguła 8: „Lista nie czeka na plik wersji.”
- Rozdz. 1, ostatni akapit: „Odwołania w plikach są względne (plan, kryterium 3). Strona przekierowania spod adresu bez `app/` nie należy do paczki. Publikacja podglądu nie zmienia plików w `app/`.”

**Do wiadomości operatora:**
- **W-01.** Reguły 1–3 i 7, czyli ochrona danych, są w module `start`. Nie obejmą go progi 90% i 60%, sprawdzi go tylko Playwright. Możesz to przyjąć albo zlecić wydzielenie kolejności działań do modułu logiki.
- **W-02.** REQ-006 mówi o „pierwszym zapisie”, reguła 7 o „pierwszym udanym”. Różnica: po nieudanym pierwszym zapisie prośba pada dopiero przy następnym.
- **W-03.** Po U-04 użytkownik starej strony z nowszym zapisem zobaczy ekran z REQ-009 i po potwierdzeniu może skasować nowsze dane. Wynika to z REQ-009; wyjątek wymagałby zmiany wymagania.
- **W-04.** A-1 wiąże dane próby z nazwą konta i repozytorium: zmiana którejkolwiek też oznacza pustą listę.

## Czego nie dało się potwierdzić
- Prób P-1–P-11: są poza repozytorium. W Node.js potwierdzono tylko zasadę z P-6 i długość ikony z P-5.
- Zachowania WebKit i Safari: limit pola, wiadomość z innej karty, Esc, odświeżanie, zapis tuż przed zamknięciem. Brzmienie U-01 nie było próbowane w żadnej przeglądarce; po to jest nowy test.
- Czy pusta strona działa już pod adresem podglądu. W kopii nie ma katalogu `strona/`; plików CI nie czytano, bo są poza zleceniem.
