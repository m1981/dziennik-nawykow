# Przegląd wymagań funkcji ZAK-01 — nr 03

| Pole | Wartość |
|---|---|
| Funkcja | ZAK-01 (lista nawyków) |
| Numer przeglądu | 03 (poprzedni: 02, treść z commita `1c8e14c`, zapis w commicie `e69cdbc`) |
| Data | 2026-11-28 |
| Commit | `ad08a8c` (gałąź `zak-01/wymagania-b`; drzewo robocze bez zmian) |
| Kto | niezależny weryfikator (agent), nie autor treści |
| Zakres | pliki zmienione po przeglądzie nr 02 (REQ-002, REQ-003, REQ-008, REQ-009, `SCIEZKI.md`): wąsko, tylko poprawki U-10 – U-14; pliki bez zmian (REQ-001, REQ-004 – REQ-007): tylko skrót, wynik z przeglądu nr 02; plików nowych nie ma |
| Co czytano | `wymagania/ZAK-01/przeglady/PRZEGLAD-02.md`; `git diff e69cdbc..ad08a8c -- wymagania/ZAK-01/` (oraz tytuł commita `ad08a8c` i listę plików, które zmienia); bieżące `REQ-001.md` – `REQ-009.md` i `SCIEZKI.md`; `plan/PLAN.md`; `plan/BRAMKA-1.md` (skrót `abb2ec83317552d0967076b7fc1a4a37eedad7cfa1e7a39fe6bfbf0a405aa83c`, ten sam co w przeglądzie nr 02); decyzje operatora i tabela skrótów ze zlecenia. Nic więcej. |
| Skróty | wszystkie dziesięć plików zgłoszenia i plan zgodne z tabelą zlecenia; skrót zestawu policzony od nowa (wiersze „ścieżka skrót”, sortowanie bajtowe) zgodny ze zleceniem |

## 1. Wyniki

| Plik | SHA-256 | Wynik |
|---|---|---|
| `wymagania/ZAK-01/REQ-001.md` | `3ba86848a29a503a20f480e43ba51cdda48410c9996afb4ec80c23f2cd6e5e4d` | zweryfikowane |
| `wymagania/ZAK-01/REQ-002.md` | `e7b83084ce692608a820d22d8053b5f9e636011fe3b7f16b99fd63c5a08b4645` | zweryfikowane |
| `wymagania/ZAK-01/REQ-003.md` | `79243c343f26c10b97521829711a23c341adf817fab8fc01761f1d6f5d4ddecc` | zweryfikowane |
| `wymagania/ZAK-01/REQ-004.md` | `f6cb55f85a20d9f5a1b5c06a5d7709a044b55447e41c9582892431e05fd70f37` | zweryfikowane |
| `wymagania/ZAK-01/REQ-005.md` | `3ade20ea78f7294566b75a51243640f4f09082c6c71105aa51167440c7512cf5` | zweryfikowane |
| `wymagania/ZAK-01/REQ-006.md` | `2235ca19e86a293823443c999ab1acadbb255ec839aab89e4e6519b718a3dbb8` | zweryfikowane |
| `wymagania/ZAK-01/REQ-007.md` | `7d7fe040a2e7e8ba286954efcb4898bbb092b2f40ea049ab54f2b2a5980b9961` | zweryfikowane |
| `wymagania/ZAK-01/REQ-008.md` | `a764f0085950d25091d9dcc1bcd3501b37f45e059d97c84c3932106d1814779e` | zweryfikowane |
| `wymagania/ZAK-01/REQ-009.md` | `688647bc7c6f9a0b3e919f7ac6bb63227e3b43e550dd45c7a753bce16718d122` | zweryfikowane |
| `wymagania/ZAK-01/SCIEZKI.md` | `8ec7d05b3b0e1412db5c627a646af88e1df1d3b6352c1ada6b298d8cc4b204c8` | zweryfikowane |

Obiekty powiązane:

| Plik | SHA-256 |
|---|---|
| `plan/PLAN.md` | `f3a0e434f1239890f3b09656760d5a95dcf68f862d80d483b75b60d2ac1410ad` |

Skrót zestawu (przepisany ze zlecenia): `018a924a216132dc9621608e5025a74b2739797ff7de72b59976e0c45c08d505`

Poprawki: 5 w pełni, 0 częściowo, 0 niewprowadzonych. Nowe uwagi: 0 blokuje, 2 do poprawy, 3 do wiadomości operatora.

Pięć plików bez zmian (REQ-001, REQ-004 – REQ-007) ma te same skróty co w tabeli przeglądu nr 02; wynik przepisany z przeglądu nr 02. Pięć plików zmienionych miało w commicie `e69cdbc` skróty z tabeli przeglądu nr 02, więc różnica jest liczona od treści, którą tamten przegląd ocenił.

## 2. Poprawki po przeglądzie nr 02

Każde gotowe brzmienie porównałem z bieżącym plikiem znak w znak (wyszukanie dokładnego ciągu, każdy znaleziony dokładnie raz) i sprawdziłem miejsce wstawienia.

| Uwaga | Plik | Status | Różnica brzmienia |
|---|---|---|---|
| U-10 | REQ-008 | w pełni | brak (pierwsze i ostatnie zdanie treści, przypadki 2 i 3) |
| U-11 | REQ-009 | w pełni | brak (zamiana w drugim zdaniu; dwa zdania po trzecim; początek przypadku 1; przypadek 6); „do czasu wyboru” nie ma już w pliku |
| U-12 | SCIEZKI | w pełni | brak (kroki GS-04; zdanie pod tabelą jako osobny akapit) |
| U-13 | REQ-002 | w pełni | brak (zdanie we wskazanym miejscu). Przypadku, który sprawdza nowe zdanie, nie ma — gotowe brzmienie go nie przewidywało |
| U-14 | REQ-003 | w pełni | brak (zdanie na końcu treści; przypadek 7; ciąg ma 41 znaków) |

Uwagi do wiadomości operatora z przeglądu nr 02: według zlecenia nie było nowych decyzji. O-07 (krok GS-04 niewykonalny w bramce 4) traci przedmiot w tym wariancie: GS-04 nie wymaga już adresu wydania. O-08, O-09 i O-10 pozostają bez decyzji (zob. O-11 i O-13).

**Sprzeczności po poprawkach.** Między plikami nie znalazłem sprzeczności: GS-04 zgadza się z przypadkiem 1 w REQ-008, zdanie pod tabelą ścieżek wskazuje istniejący test (REQ-008, punkt 3), REQ-003 odsyła do zdań, które są w REQ-002. W plikach zostały dwa miejsca niespójne po poprawkach:

- REQ-003: po U-14 jest powiedziane wprost, że po odmowie tekst zostaje w polu zmiany nazwy, a przypadki 3 i 6 zaczynają się od „wybieram „Zmień nazwę”” przy nawyku, którego pole po przypadkach 2 i 5 jest nadal otwarte (U-15).
- REQ-008: drugie zdanie treści („gdy plik wersji mówi, że to kandydat, strona pokazuje też stały napis”) i nowe ostatnie zdanie („bez napisu”, gdy brakuje commita albo skrótu) dają różny wynik dla pliku kandydata bez commita. Ostatnie zdanie czytam jako wyjątek, ale żaden przypadek tego nie sprawdza (U-16).

REQ-009: nowe zdania nie przeczą ostatniemu zdaniu treści (brak danych: pusta lista bez komunikatu) ani przypadkowi 2 — pod warunkiem, że „odczyt się uda” znaczy „odczytano listę nawyków albo stwierdzono brak danych”. Plik tego nie definiuje; nie zgłaszam.

## 3. Zmiany spoza uwag

Brak. Każdy fragment różnicy `e69cdbc..ad08a8c` w `wymagania/ZAK-01/` odpowiada gotowemu brzmieniu jednej z uwag U-10 – U-14. Commit `ad08a8c` zmienia tylko pięć plików z tabeli poprawek; katalog `przeglady/` jest bez zmian.

## 4. Ocena plików nowych i zestawu

Plików nowych nie ma. Nowych wierszy w liście ścieżek nie ma; zmiany w `SCIEZKI.md` to brzmienie U-12.

**Zestaw.** Kompletność wobec planu i decyzji 61, 62, 63: bez zmian wobec przeglądu nr 02. Spójność: jak w rozdz. 2. Pokrycie ścieżkami: GS-01 – GS-04 dotykają REQ-001 – REQ-005 i REQ-008; REQ-006, REQ-007 i REQ-009 są wyłączone z podanym powodem; każdy krok GS-04 da się teraz wykonać w bramce 4 (kryterium 5 planu). Wymagań jest 9 przy wskaźniku „do 6” (O-13).

## 5. Nowe uwagi

### Klasa: blokuje

Brak.

### Klasa: do poprawy

#### U-15 — `wymagania/ZAK-01/REQ-003.md` — do poprawy

Skutek U-14. Treść mówi teraz wprost, że pole zmiany nazwy po odmowie zachowuje się jak pole nazwy w REQ-002 (wpisany tekst zostaje w polu). (a) Żaden przypadek tego nie sprawdza. (b) Przypadki są wykonywane po kolei (przypadek 6 zakłada wynik przypadku 1), a po odmowie w przypadkach 2 i 5 pole przy „Woda” zostaje otwarte; przypadki 3 i 6 każą wtedy wybrać „Zmień nazwę” przy „Woda”, czego wynik nie jest opisany.

Gotowe brzmienie:

- przypadek 2: „Przy „Woda” wybieram „Zmień nazwę”, zastępuję treść pola tekstem „czytanie” i zatwierdzam: nazwa się nie zmienia, widać komunikat „Taki nawyk już jest na liście”, w polu zostaje „czytanie”. Wybieram „Anuluj”: na liście nadal jest „Woda”.”
- przypadek 5: „Przy „Woda” wybieram „Zmień nazwę”, czyszczę pole i zatwierdzam: na liście nadal jest „Woda”, widać komunikat „Podaj nazwę nawyku”. Wybieram „Anuluj”: na liście nadal jest „Woda”.”

#### U-16 — `wymagania/ZAK-01/REQ-008.md` — do poprawy

Skutek U-10. Treść wymienia trzy braki w pliku wersji (commit, skrót, rodzaj), a test sprawdza tylko brak rodzaju. Dla pliku, który mówi „kandydat”, ale nie ma commita, drugie zdanie treści każe pokazać napis „kandydat — nie wydanie”, a ostatnie zdanie każe go nie pokazywać; test tego nie rozstrzyga.

Gotowe brzmienie — przypadek 3: „Test automatyczny na obu platformach (PLT-A, PLT-B) podstawia kolejno: plik wersji kandydata, plik wersji wydania, plik wersji bez rodzaju, plik wersji bez commita (z rodzajem „kandydat”) i brak pliku. W pierwszym przypadku widać „wersja” i „paczka” ze znakami z podstawionego pliku oraz napis „kandydat — nie wydanie”; w drugim to samo bez napisu; w trzecim, czwartym i piątym widać „wersja nieznana”, nie ma napisu „kandydat — nie wydanie”, a dodanie nawyku „Czytanie” działa.”

Brzmienie przyjmuje rozstrzygnięcie z tego wariantu („wersja nieznana” bez napisu kandydata); operator go nie potwierdził (O-11).

### Klasa: do wiadomości operatora

#### O-11 — `REQ-008.md`, `REQ-009.md` — co ten wariant rozstrzyga bez decyzji operatora

Brzmienia U-10 i U-11 zawierają wybory produktowe, do których w zleceniu nie ma decyzji. Zatwierdzenie tego wariantu je przyjmuje:

- REQ-008: gdy pliku wersji nie da się odczytać albo jest niepełny, strona pokazuje tylko „wersja nieznana”, bez napisu „kandydat — nie wydanie” (pytanie z O-08, przyjęte „nie”). Plan (rozdz. 10) mówi, że strona pod adresem podglądu pokazuje stały napis na podstawie pliku wersji; nie mówi, co ma być bez pliku. Skutek: kandydat, którego plik wersji się nie wczytał, wygląda tak samo jak wydanie, którego plik się nie wczytał. Gdy w pliku brakuje tylko rodzaju, strona nie pokazuje też commita ani skrótu, choć je ma.
- REQ-009: komunikat z wyborem „Zacznij od pustej listy” obejmuje teraz także błąd odczytu, przy którym aplikacja nie wie, czy dane są zapisane. Przy błędzie przejściowym użytkownik może więc potwierdzić usunięcie danych, które są całe; pytanie nazywa je „nieczytelnymi”. Użytkownik bez żadnych danych, u którego przeglądarka odrzuca odczyt, zobaczy komunikat o zapisanych nawykach. Żaden plik nie mówi, co się dzieje, gdy samo usunięcie się nie uda.
- Nadal nierozstrzygnięte z O-08: czy wersję widać na ekranie z komunikatem z REQ-009.

#### O-12 — `REQ-008.md` — przypadek 2 da się wykonać dopiero po bramce 5

Przypadek 2 mówi o adresie wydania „po opublikowaniu wydania (po bramce 5)”, a kryterium 1 planu wymaga, żeby każde wymaganie było przetestowane przed wydaniem. Brzmienie dodaje, że przed bramką 5 to zachowanie sprawdza tylko test z punktu 3, więc wymaganie da się przetestować przypadkami 1 i 3 — dlatego nie daję klasy „blokuje”. Nie wiem, czy mechanizm, który wylicza stan „przetestowane”, liczy przypadek 2. Jeśli liczy, REQ-008 nie osiągnie tego stanu przed bramką 5 i kryterium 1 nie będzie spełnione. Nie jest też zapisane, kto wykonuje przypadek 2 po wydaniu i gdzie trafia wynik.

#### O-13 — zestaw — wybór wariantu i sprawy bez decyzji

- Ten wariant usuwa wadę z O-07: w treści z przeglądu nr 02 ostatniego kroku GS-04 nie da się wykonać w bramce 4. Drugiego wariantu nie czytałem; znam go tylko jako treść z commita `e69cdbc`.
- W kolejce „do poprawy” są po tym przeglądzie U-15 i U-16; obie zmieniają tylko przypadki sprawdzenia, nie treść wymagań.
- Bez decyzji pozostają: O-01 i O-09 (9 wymagań przy wskaźniku „do 6” dla REL-0.1), O-03 (sprawdzenie tylko automatyczne w REQ-006, REQ-007 i REQ-009), O-04 (skuteczność prośby o trwałą pamięć), O-10 (wersja na stronie potwierdza plik wersji pod adresem, nie pliki strony na telefonie).

## 6. Czego nie dało się potwierdzić

1. Stan planu „zatwierdzony” potwierdza tylko `plan/BRAMKA-1.md`, rekord napisany przez autora planu, bez podpisanego tagu. Skrót planu zgadza się z rekordem i ze zleceniem.
2. Decyzje operatora (i to, że po przeglądzie nr 02 nie było nowych) znam wyłącznie ze zlecenia; rejestru pytań nie czytałem. Nie wiem, gdzie i jak operator wybiera wariant.
3. Nie wiem, jak mechanizm liczy stan „przetestowane” dla przypadków ręcznych i dla przypadku wykonalnego dopiero po bramce 5 (O-12), ani kiedy wprowadzana jest kolejka „do poprawy” względem podpisu w bramce 2.
4. Niczego nie uruchamiałem. Wykonalność testów z REQ-008 (podstawienie pliku wersji, także niepełnego) i z REQ-009 (pamięć, która odrzuca odczyt, a potem go przywraca) oceniam tylko z opisu. Format i położenie pliku wersji nie są opisane w tym, co czytałem.
5. `PRZEGLAD-02.md` nie ma skrótu w zleceniu. Jego treść jest taka sama jak w commicie `e69cdbc` (skrót `97e3200ff4c211c931e5794d00faa888847f309e5ea2f3f3384e5ae649e84a51`); nie potwierdzę, że jest w brzmieniu z dnia przeglądu.
6. Skutki opisane w O-11 dla REQ-009 (błąd przejściowy, przeglądarka odrzucająca odczyt u użytkownika bez danych) wynikają z brzmienia wymagania; nie wiem, czy i kiedy takie błędy występują na PLT-A i PLT-B.
