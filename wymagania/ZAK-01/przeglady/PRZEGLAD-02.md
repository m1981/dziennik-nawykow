# Przegląd wymagań funkcji ZAK-01 — nr 02

| Pole | Wartość |
|---|---|
| Funkcja | ZAK-01 (lista nawyków) |
| Numer przeglądu | 02 (poprzedni: 01, commit `88dc33f`) |
| Data | 2026-11-28 |
| Commit | `1c8e14c` (gałąź `zak-01/wymagania`; drzewo robocze bez zmian) |
| Kto | niezależny weryfikator (agent), nie autor treści |
| Zakres | pliki zmienione po przeglądzie nr 01 (REQ-001 – REQ-007, GS-02 i GS-03 w `SCIEZKI.md`): wąsko, tylko poprawki; pliki nowe (REQ-008, REQ-009) i nowe fragmenty `SCIEZKI.md` (GS-04, zdanie pod tabelą): pełna ocena |
| Co czytano | `wymagania/ZAK-01/przeglady/PRZEGLAD-01.md`; `git diff 88dc33f..1c8e14c -- wymagania/ZAK-01/` (oraz tytuły trzech commitów z tego zakresu); bieżące `REQ-001.md` – `REQ-009.md` i `SCIEZKI.md`; `plan/PLAN.md`; `plan/BRAMKA-1.md` (skrót `abb2ec83317552d0967076b7fc1a4a37eedad7cfa1e7a39fe6bfbf0a405aa83c`, ten sam co w przeglądzie nr 01); decyzje operatora i tabela skrótów ze zlecenia. Nic więcej. |
| Skróty | wszystkie dziesięć plików zgłoszenia i plan zgodne z tabelą zlecenia; skrót zestawu policzony od nowa (wiersze „ścieżka skrót”, sortowanie bajtowe) zgodny ze zleceniem |

## 1. Wyniki

| Plik | SHA-256 | Wynik |
|---|---|---|
| `wymagania/ZAK-01/REQ-001.md` | `3ba86848a29a503a20f480e43ba51cdda48410c9996afb4ec80c23f2cd6e5e4d` | zweryfikowane |
| `wymagania/ZAK-01/REQ-002.md` | `806e3bbe781948aedf911a801779de2088181a525cd3ae0b94411fccfec68fbc` | zweryfikowane |
| `wymagania/ZAK-01/REQ-003.md` | `a1bf3c1e9a486e3b18fbbecfda416c1fda0bb0f982941eb24fa8240d3e597b5d` | zweryfikowane |
| `wymagania/ZAK-01/REQ-004.md` | `f6cb55f85a20d9f5a1b5c06a5d7709a044b55447e41c9582892431e05fd70f37` | zweryfikowane |
| `wymagania/ZAK-01/REQ-005.md` | `3ade20ea78f7294566b75a51243640f4f09082c6c71105aa51167440c7512cf5` | zweryfikowane |
| `wymagania/ZAK-01/REQ-006.md` | `2235ca19e86a293823443c999ab1acadbb255ec839aab89e4e6519b718a3dbb8` | zweryfikowane |
| `wymagania/ZAK-01/REQ-007.md` | `7d7fe040a2e7e8ba286954efcb4898bbb092b2f40ea049ab54f2b2a5980b9961` | zweryfikowane |
| `wymagania/ZAK-01/REQ-008.md` | `740288f0dcfffa1f6ea6b35c6ef188698c18aead736b8981fa69248a39d44547` | zweryfikowane |
| `wymagania/ZAK-01/REQ-009.md` | `d7e3d3f98d7d277b7dec6aad2e90916b3efd9f1e4eda4f8165373c9146c45f12` | zweryfikowane |
| `wymagania/ZAK-01/SCIEZKI.md` | `6a99e1eb7034e6823942ebfb9300be0c2a87276cf5a104f81db44f9a6377bb3a` | zweryfikowane |

Obiekty powiązane:

| Plik | SHA-256 |
|---|---|
| `plan/PLAN.md` | `f3a0e434f1239890f3b09656760d5a95dcf68f862d80d483b75b60d2ac1410ad` |

Skrót zestawu (przepisany ze zlecenia): `35353e9c3d80f47c7666932b505be5615daec637ad2c0026c59a5105c84fdbbf`

Poprawki: 9 w pełni, 0 częściowo, 0 niewprowadzonych. Nowe uwagi: 0 blokuje, 5 do poprawy, 4 do wiadomości operatora.

## 2. Poprawki po przeglądzie nr 01

Każde gotowe brzmienie porównałem z bieżącym plikiem znak w znak (wyszukanie dokładnego ciągu).

| Uwaga | Plik | Status | Różnica brzmienia |
|---|---|---|---|
| U-01 (blokuje) | REQ-002 | w pełni | brak; wprowadzono pierwszy wariant, zgodnie z odpowiedzią „63 a” |
| U-02 | REQ-002 | w pełni | brak (zdania w treści po drugim zdaniu; przypadek 2 zastąpiony; przypadki 5 i 6 dopisane; ciąg ma 41 znaków) |
| U-03 | REQ-001 | w pełni | brak |
| U-04 | REQ-003 | w pełni | brak („zastępuję treść pola tekstem” w przypadkach 1–3; przypadki 5 i 6 dopisane) |
| U-05 | REQ-004 | w pełni | brak |
| U-06 | REQ-005 | w pełni | brak |
| U-07 | REQ-006 | w pełni | brak |
| U-08 | REQ-007 | w pełni | brak |
| U-09 | SCIEZKI | w pełni | brak |

Uwagi do wiadomości operatora z przeglądu nr 01:

| Uwaga | Co się stało |
|---|---|
| O-02 | odpowiedź „63 a”: wariant bez komunikatu, wprowadzony przez U-01. Pozostałe punkty O-02 (co liczy się jako znak, podwójna spacja w środku nazwy) — w zleceniu nie ma decyzji. |
| O-05 | odpowiedź „61 tak”: jest `REQ-008.md` i ścieżka GS-04. |
| O-06 | odpowiedź „62 tak”: jest `REQ-009.md`; podpowiedzi przy pustej liście nie ma w żadnym pliku. |
| O-01, O-03, O-04 | w zleceniu nie ma decyzji (zob. O-09). |

**Sprzeczności po poprawkach.** Nie znalazłem sprzeczności w plikach ani między plikami. Dwa miejsca, w których poprawki razem zostawiły niejasność: limit pola a spacje (U-13) i pole zmiany nazwy a limit z REQ-002 (U-14). Tekstu „Nazwa może mieć najwyżej 40 znaków” (wariant odrzucony) nie ma w żadnym pliku.

## 3. Zmiany spoza uwag

| Zmiana | Skąd | Ocena |
|---|---|---|
| nowy plik `REQ-008.md` | decyzja 61 | uzasadniona; ocena w rozdz. 4 |
| nowy plik `REQ-009.md` | decyzja 62 | uzasadniona; ocena w rozdz. 4 |
| `SCIEZKI.md`: nowy wiersz GS-04 | decyzja 61 | uzasadniona; ocena w rozdz. 4 |
| `SCIEZKI.md`: zdanie pod tabelą — „REQ-006 ani REQ-007: oba mają” zmienione na „REQ-006, REQ-007 ani REQ-009: wszystkie trzy mają” | skutek decyzji 62 | uzasadniona i prawdziwa (wszystkie trzy pliki mówią „sprawdzenie tylko automatyczne”) |
| nowy plik `przeglady/PRZEGLAD-01.md` | zapis poprzedniego przeglądu | nie jest wymaganiem; skróty z jego tabeli zgadzają się z plikami z commita `88dc33f` |

Innych zmian w `wymagania/ZAK-01/` nie ma.

## 4. Ocena plików nowych i zestawu

**REQ-008.** Zgodne z pytaniem 61 i z planem (kryterium 5: strona pokazuje commit i skrót z pliku wersji; rozdz. 10: napis na podstawie pliku wersji). Przypadki 1 i 3 nazywają obserwowalny wynik i sposób sprawdzenia. Wady: przypadku 2 nie da się wykonać przed bramką 5; treść nie używa napisów „wersja” i „paczka”, które sprawdza warunek; nie jest rozstrzygnięty plik wersji czytelny, ale niepełny, ani to, czy przy „wersja nieznana” widać napis kandydata (U-10). Plik łączy wersję, napis kandydata i brak pliku wersji — tak sformułowano je w pytaniu 61, więc nie zgłaszam tego jako wady. Nie koliduje z listą „nie robimy”. Nie zgłaszam: „na dole ekranu listy” nie mówi, czy wersję widać bez przewijania długiej listy.

**REQ-009.** Zgodne z pytaniem 62 i idzie dalej: dodaje usunięcie nieczytelnych danych po potwierdzeniu (O-08). Testy nazywają obserwowalny wynik. Wady: treść wymienia dwie przyczyny, a testy sprawdzają jedną; wynik udanego „Spróbuj ponownie” nie jest opisany; test nie mówi, gdzie zapisuje dane (U-11). Ostatnie zdanie (brak danych: pusta lista bez komunikatu) wyznacza granicę wymagania i zgadza się z decyzją „bez podpowiedzi”. Nie koliduje z listą „nie robimy” (nie jest importem ani eksportem).

**GS-04.** Pokrywa REQ-008. Wady: nie mówi, który adres otwieram; ostatniego kroku nie da się wykonać w bramce 4; nie ma odpowiednika automatycznego (U-12).

**Zestaw.** Kompletność: opis funkcji z planu (rozdz. 3), prośba z R-02 i kryterium 6 pokryte jak w przeglądzie nr 01; decyzje 61, 62 i 63 są wprowadzone. Spójność: nowe pliki nie przeczą starym — REQ-009 jest wyjątkiem od REQ-005 tylko dla danych nieczytelnych, a pusta lista po REQ-004 (przypadek 3) jest czytelnym zapisem. Pokrycie ścieżkami: GS-01 – GS-04 dotykają REQ-001 – REQ-005 i REQ-008; zdanie pod tabelą wyłącza REQ-006, REQ-007 i REQ-009 z powodem. Wymagań jest 9 przy wskaźniku „do 6” (O-09).

## 5. Nowe uwagi

### Klasa: blokuje

Brak.

### Klasa: do poprawy

#### U-10 — `wymagania/ZAK-01/REQ-008.md` — do poprawy

(a) Przypadku 2 nie da się wykonać przed bramką 5: według planu (kryterium 3) paczka trafia pod adres wydania dopiero po bramce 5, a kryterium 1 wymaga przetestowania wymagania przed wydaniem. To samo zachowanie sprawdza test z przypadku 3. (b) Treść nie podaje napisów „wersja” i „paczka”, które sprawdza warunek. (c) Nie jest rozstrzygnięte, co strona pokazuje, gdy plik wersji jest czytelny, ale brakuje w nim commita, skrótu albo rodzaju, ani czy przy „wersja nieznana” widać napis kandydata. (d) Przypadek 3 nie mówi, że pokazane znaki pochodzą z podstawionego pliku.

Gotowe brzmienie:

- treść, pierwsze zdanie: „Na dole ekranu listy strona pokazuje napis „wersja” z 7 pierwszymi znakami commita i napis „paczka” z 8 pierwszymi znakami skrótu paczki, odczytane z pliku wersji, który leży obok paczki.”
- treść, ostatnie zdanie: „Gdy pliku wersji nie da się odczytać albo brakuje w nim commita, skrótu lub rodzaju (kandydat albo wydanie), strona pokazuje tylko „wersja nieznana”, bez napisu „kandydat — nie wydanie”, a lista działa bez zmian.”
- przypadek 2: „Po opublikowaniu wydania (po bramce 5) pod adresem wydania widzę „wersja” i „paczka” z tymi samymi znakami co w raporcie gotowości, a napisu „kandydat — nie wydanie” nie ma. Przed bramką 5 to zachowanie sprawdza tylko test z punktu 3.”
- przypadek 3: „Test automatyczny na obu platformach (PLT-A, PLT-B) podstawia kolejno: plik wersji kandydata, plik wersji wydania, plik wersji bez rodzaju i brak pliku. W pierwszym przypadku widać „wersja” i „paczka” ze znakami z podstawionego pliku oraz napis „kandydat — nie wydanie”; w drugim to samo bez napisu; w trzecim i czwartym widać „wersja nieznana”, nie ma napisu „kandydat — nie wydanie”, a dodanie nawyku „Czytanie” działa.”

Czy przy „wersja nieznana” napis kandydata ma być widoczny, to wybór operatora (O-08); brzmienie przyjmuje „nie”.

#### U-11 — `wymagania/ZAK-01/REQ-009.md` — do poprawy

(a) Treść wymienia dwie przyczyny (odczyt się nie udaje; dane nie są listą), a testy sprawdzają tylko drugą. Nie jest rozstrzygnięty błąd odczytu, przy którym aplikacja nie wie, czy dane są zapisane — to przypadek utraty danych z O-06. (b) Nie jest opisane ani sprawdzane, co się dzieje, gdy „Spróbuj ponownie” się uda. (c) „do czasu wyboru” jest nieścisłe: po nieudanym „Spróbuj ponownie” blokada trwa (tak mówi przypadek 2). (d) Przypadek 1 nie mówi, że dane trafiają tam, gdzie aplikacja przechowuje listę; zapisane gdzie indziej dałyby wynik z przypadku 5.

Gotowe brzmienie:

- treść, w drugim zdaniu „i do czasu wyboru nie pozwala dodawać, zmieniać ani usuwać nawyków” zastąpić przez: „i nie pozwala dodawać, zmieniać ani usuwać nawyków, dopóki odczyt się nie uda albo użytkownik nie potwierdzi rozpoczęcia od pustej listy”.
- treść, po trzecim zdaniu dopisać: „Gdy odczyt kończy się błędem, aplikacja postępuje tak samo, także wtedy, gdy nie może ustalić, czy dane są zapisane. Gdy ponowny odczyt się uda, aplikacja pokazuje odczytaną listę bez komunikatu.”
- przypadek 1, początek: „Test zapisuje w miejscu, w którym aplikacja przechowuje listę, dane, które nie są listą nawyków, i otwiera stronę: …” (dalej bez zmian).
- dopisać przypadek 6: „Lista ma zapisany nawyk „Czytanie”. Test podstawia pamięć przeglądarki, która odrzuca odczyt, i otwiera stronę: widać komunikat „Nie udało się odczytać zapisanych nawyków.”, nie ma pola dodawania nawyku. Test przywraca odczyt i wybiera „Spróbuj ponownie”: lista pokazuje „Czytanie”, nie ma komunikatu.”

#### U-12 — `wymagania/ZAK-01/SCIEZKI.md` — do poprawy

GS-04: (a) „Otwieram adres aplikacji” nie mówi, który adres, a ścieżka wymaga adresu podglądu. (b) Kroku „pod adresem wydania go nie ma” nie da się wykonać w bramce 4: w REL-0.1 pod adresem wydania nie ma jeszcze paczki, a w późniejszych wydaniach jest tam poprzednie wydanie, nie kandydat (jak U-10 a). (c) Ścieżki przechodzi też CI na paczce (kryterium 4), a dla GS-04 nie ma odpowiednika automatycznego, jaki GS-03 ma w REQ-005.

Gotowe brzmienie:

- GS-04, kroki: „Otwieram adres podglądu. Na dole ekranu listy widzę „wersja” i „paczka”; porównuję znaki z raportem gotowości. Widzę napis „kandydat — nie wydanie”.”
- pod tabelą dopisać: „W CI ścieżce GS-04 odpowiada test z REQ-008, punkt 3, dla pliku wersji kandydata.”

#### U-13 — `wymagania/ZAK-01/REQ-002.md` — do poprawy

Skutek U-01 i U-02 razem: długość nazwy „sprawdza się po pominięciu spacji”, ale nie jest powiedziane, czy limit 40 znaków pola liczy spacje z początku i końca. Żaden przypadek tego nie rozróżnia.

Gotowe brzmienie — po zdaniu kończącym się na „aplikacja nie pokazuje przy tym komunikatu.” dopisać: „Limit pola liczy wszystkie znaki w polu, także spacje na początku i końcu.”

#### U-14 — `wymagania/ZAK-01/REQ-003.md` — do poprawy

Skutek U-01: reguła długości jest teraz opisana jako zachowanie „pola nazwy” (pole dodawania), a REQ-003 mówi o „polu zmiany nazwy” i odsyła ogólnie do reguł z REQ-002. Nie jest powiedziane wprost ani sprawdzane, że pole zmiany nazwy też nie przyjmuje 41. znaku.

Gotowe brzmienie:

- do treści dopisać: „Pole zmiany nazwy ogranicza długość i zachowuje się po odmowie tak samo jak pole nazwy w REQ-002.”
- dopisać przypadek 7: „Przy „Czytanie” wybieram „Zmień nazwę” i zastępuję treść pola tekstem „1234567890123456789012345678901234567890X” (41 znaków): w polu nie ma „X”. Wybieram „Anuluj”: na liście nadal jest „Czytanie”.”

### Klasa: do wiadomości operatora

#### O-07 — `REQ-008.md`, `SCIEZKI.md` — krok ścieżki niewykonalny w bramce 4 (przypadek graniczny klasy)

GS-04 i przypadek 2 w REQ-008 każą sprawdzić adres wydania, a plan umieszcza tam paczkę dopiero po bramce 5. W obecnym brzmieniu operator nie przejdzie całej ścieżki GS-04 w bramce 4 wydania REL-0.1, a kryterium 5 tego wymaga. Dałem „do poprawy” (U-10, U-12), nie „blokuje”, bo zachowanie sprawdza test automatyczny, a poprawka to dwa zdania. Nie wiem, czy kolejka „do poprawy” jest wprowadzana przed podpisem w bramce 2. Jeśli nie, operator zatwierdzi listę ścieżek z krokiem, którego nie wykona; wtedy U-10 i U-12 warto wprowadzić przed podpisem.

#### O-08 — `REQ-008.md`, `REQ-009.md` — decyzje produktowe, które zatwierdzi podpis

- REQ-009 dodaje więcej, niż było w pytaniu 62: wybór „Zacznij od pustej listy”, który po potwierdzeniu usuwa nieczytelne dane. Jest to nieodwracalne, a eksportu nie ma (lista „nie robimy”). Bez tego wyboru użytkownik z nieczytelnymi danymi nie mógłby już używać aplikacji.
- REQ-009: gdy danych nie ma wcale (także po usunięciu ich przez przeglądarkę, R-02), użytkownik widzi pustą listę bez żadnej informacji.
- REQ-008: skrócenie do 7 znaków commita i 8 znaków skrótu; miejsce „na dole ekranu listy”; tekst „wersja nieznana”; dosłowne teksty komunikatów i pytań w REQ-009.
- Nierozstrzygnięte: czy przy „wersja nieznana” ma być widoczny napis kandydata (U-10 przyjmuje „nie”); czy wersję widać także na ekranie z komunikatem z REQ-009.

#### O-09 — zestaw — wskaźnik budżetu i uwagi bez decyzji

Wymagań jest 9 przy wskaźniku „do 6” dla REL-0.1 (plan, rozdz. 8; wskaźnik, nie blokada; przekroczenie zapisuje się w raporcie gotowości). W zleceniu nie ma decyzji do O-01 (budżet), O-03 (sprawdzenie tylko automatyczne) ani O-04 (skuteczność prośby o trwałą pamięć). O-03 dotyczy teraz trzech z dziewięciu wymagań (REQ-006, REQ-007, REQ-009). Brzmienie U-07 w REQ-006 przyjęło odczytanie „po każdym otwarciu strony”, które przegląd nr 01 wiązał z O-04.

#### O-10 — `REQ-008.md` — co naprawdę potwierdza wersja na stronie

Wersja na stronie pochodzi z pliku wersji, który leży poza paczką (plan, kryterium 3). Zgodność z raportem gotowości potwierdza więc plik wersji pod adresem, a nie to, że pliki strony na telefonie pochodzą z tej paczki. Według mojej ogólnej wiedzy, niesprawdzonej w tym przeglądzie, przeglądarka może pokazać stare pliki strony z pamięci podręcznej razem ze świeżo pobranym plikiem wersji. Plan (kryterium 5) zakłada, że porównanie „wykrywa starą wersję na telefonie”. To sprawa planu i architektury (bramka 2a), nie brzmienia REQ-008.

## 6. Czego nie dało się potwierdzić

1. Stan planu „zatwierdzony” potwierdza tylko `plan/BRAMKA-1.md`, rekord napisany przez autora planu, bez podpisanego tagu. Skrót planu zgadza się z rekordem i ze zleceniem.
2. Decyzje operatora znam wyłącznie z przytoczenia w zleceniu; rejestru pytań nie czytałem.
3. Format, nazwa i położenie pliku wersji oraz sposób, w jaki strona czyta plik leżący „obok paczki”, nie są opisane w tym, co czytałem. Wykonalność testów z REQ-008 (podstawienie pliku wersji) i z REQ-009 (pamięć, która odrzuca odczyt) oceniam tylko z opisu; niczego nie uruchamiałem.
4. Nie wiem, co jest pod adresem wydania przed bramką 5 w REL-0.1; U-10 (a) i U-12 (b) wynikają tylko z kryterium 3 planu.
5. Nie wiem, jak mechanizm liczy stan „przetestowane” dla przypadków ręcznych ani kiedy wprowadzana jest kolejka „do poprawy” względem podpisu w bramce 2.
6. Zachowanie pamięci podręcznej przeglądarki (O-10) znam z ogólnej wiedzy.
7. `PRZEGLAD-01.md` nie ma skrótu w zleceniu, więc nie potwierdzę, że jest w brzmieniu z dnia przeglądu; skróty w jego tabeli zgadzają się z commitem `88dc33f`.
8. Commit `1c8e14c` według tytułu zawiera też zlecenie i zgłoszenie poza `wymagania/ZAK-01/`; nie czytałem ich.
