# Przegląd wymagań funkcji ZAK-01 — nr 01

| Pole | Wartość |
|---|---|
| Funkcja | ZAK-01 (lista nawyków) |
| Numer przeglądu | 01 |
| Data | 2026-11-28 |
| Commit | `88dc33f` (gałąź `zak-01/wymagania`; drzewo robocze bez zmian) |
| Kto | niezależny weryfikator (agent), nie autor treści |
| Co czytano | `wymagania/ZAK-01/REQ-001.md` – `REQ-007.md`, `wymagania/ZAK-01/SCIEZKI.md`, `plan/PLAN.md`, `plan/BRAMKA-1.md` (skrót `abb2ec83317552d0967076b7fc1a4a37eedad7cfa1e7a39fe6bfbf0a405aa83c`), tabela skrótów ze zlecenia. Nic więcej. |
| Skróty | wszystkie osiem plików zgłoszenia i plan zgodne z tabelą zlecenia |

## 1. Wyniki

| Plik | SHA-256 | Wynik |
|---|---|---|
| `wymagania/ZAK-01/REQ-001.md` | `895fcb78c7ab1354b7e7e90324cae7ca5846bd7d0827549d0c511bd19361997f` | zweryfikowane |
| `wymagania/ZAK-01/REQ-002.md` | `4bc1b03aaa139b3351af3c2a3881e0bcac56f31d8a827cc9b9ef541126d62fa9` | odrzucone |
| `wymagania/ZAK-01/REQ-003.md` | `341d0bf5e4c24f279ed53bdbccbc9f43eca2920c539a2610eaa53359179e5e98` | zweryfikowane |
| `wymagania/ZAK-01/REQ-004.md` | `9f54382e69897200f5d1cb96d7bd6512b5d43b66cb353dca4a3c984b51c35966` | zweryfikowane |
| `wymagania/ZAK-01/REQ-005.md` | `037c02cd2da4c555276499424068a55161f9c833ffb21906acfc3c8536afa8eb` | zweryfikowane |
| `wymagania/ZAK-01/REQ-006.md` | `2a99fc61665dd2053ee7912cad2338e36268d32a1cc685828383fc445ed4efd3` | zweryfikowane |
| `wymagania/ZAK-01/REQ-007.md` | `33f8127ffaf3e5b45e32e9f548b3f6476e0bd67c2c305338e2cb399245fffe94` | zweryfikowane |
| `wymagania/ZAK-01/SCIEZKI.md` | `bfaa43a43c0d9ca121af0799b0b60a17cbe853c1ee7b192aeb9a595c5d5370d1` | zweryfikowane |

Obiekty powiązane:

| Plik | SHA-256 |
|---|---|
| `plan/PLAN.md` | `f3a0e434f1239890f3b09656760d5a95dcf68f862d80d483b75b60d2ac1410ad` |

Uwagi: 1 blokuje, 8 do poprawy, 6 do wiadomości operatora.

## 2. Ocena zestawu

**Kompletność.** Opis funkcji z planu (rozdz. 3) jest pokryty: dodanie (REQ-001, REQ-002), zmiana nazwy (REQ-003), usunięcie (REQ-004), trwałość po zamknięciu przeglądarki (REQ-005). Ujęte jest też to, co plan każe ująć w ZAK-01: prośba o trwałą pamięć z ryzyka R-02 (REQ-006) i kryterium wydania nr 6 (REQ-005). Braki, które widzę, nie wynikają wprost z opisu funkcji, ale podpis zamknie zakres, więc je zgłaszam: żadne wymaganie nie mówi, że strona pokazuje commit i skrót (kryterium 5) ani napis „kandydat — nie wydanie” (rozdz. 10), a plan nie przypisuje tego żadnej funkcji (O-05); nie ma wymagania na nieudany odczyt zapisanej listy ani na widok pustej listy (O-06). Rozdzielenie danych podglądu i wydania (R-07) plan przypisuje architekturze, nie ZAK-01 — nie oceniałem.

**Spójność.** Jedna sprzeczność wewnątrz REQ-002: treść i przypadek 2 warunku sprawdzenia opisują różne zachowanie dla zbyt długiej nazwy (U-01). REQ-003 przejmuje reguły z REQ-002, więc jego ostateczne znaczenie zależy od poprawki U-01; sam plik nie wymaga przez to zmiany. Poza tym wymagania nie przeczą sobie ani planowi, nie kolidują z listą „nie robimy” (rozdz. 7) ani z zakresem ZAK-02 – ZAK-04. Narzucenie `navigator.storage.persist` w REQ-006 pochodzi z planu (R-02). Wymagań jest 7 przy wskaźniku „do 6” dla REL-0.1 (O-01). Nagłówek planu mówi „wstępny”; stan „zatwierdzony” wynika z `plan/BRAMKA-1.md`, skrót się zgadza.

**Lista ścieżek.** Są trzy ścieżki (plan wymaga co najmniej jednej na funkcję). Każdy krok ma pokrycie w wymaganiach, ale kolumna „Wymagania” przy GS-02 pomija REQ-001, choć ścieżka dodaje „Woda”. Ścieżki dotykają REQ-001 – REQ-005, a zapis pod tabelą mówi wprost, że nie dotykają REQ-006 i REQ-007, i podaje powód. Wady: ścieżki GS-02 i GS-03 nie nazywają stanu początkowego, GS-03 nie nazywa konkretnego wyniku i nie każe zamknąć karty (U-09).

## 3. Uwagi

### Klasa: blokuje

#### U-01 — `wymagania/ZAK-01/REQ-002.md` — blokuje

Treść mówi, że nazwy łamiącej reguły aplikacja „nie przyjmuje i mówi dlaczego”. Przypadek 2 warunku opisuje co innego: nazwa z 41 znaków jest bez komunikatu skracana do 40 i przyjmowana. Dla reguły długości nie ma też tekstu komunikatu, więc „mówi dlaczego” nie da się dla niej sprawdzić. Dwie osoby zbudują z tego pliku dwa różne zachowania, a podpis zatwierdziłby oba naraz.

Gotowe brzmienie (zachowuje przypadek 2) — ostatnie zdanie treści zastąpić przez:

> Pole nazwy nie przyjmuje więcej niż 40 znaków: 41. znak nie jest wpisywany, a z wklejonego dłuższego tekstu zostaje 40 pierwszych znaków; aplikacja nie pokazuje przy tym komunikatu. Nazwy pustej albo powtórzonej aplikacja nie przyjmuje i mówi dlaczego.

Wariant odwrotny (wybór należy do operatora, zob. O-02) — treść bez zmian, przypadek 2 zastąpić przez:

> 2. Wpisuję 41 znaków i zatwierdzam: liczba nawyków się nie zmienia, widać komunikat „Nazwa może mieć najwyżej 40 znaków”.

### Klasa: do poprawy

#### U-02 — `wymagania/ZAK-01/REQ-002.md` — do poprawy

(a) Nie jest powiedziane, czy długość i powtórzenie liczy się przed pominięciem spacji, czy po. (b) Nie wiadomo, co dzieje się z wpisanym tekstem i komunikatem po odmowie. (c) Przypadek 2 nie podaje tekstu, więc na telefonie trzeba liczyć znaki. (d) Porównanie bez względu na wielkość liter jest sprawdzane tylko na literach bez polskich znaków.

Gotowe brzmienie:

- po drugim zdaniu treści dopisać: „Długość i powtórzenie sprawdza się po pominięciu tych spacji. Po odmowie wpisany tekst zostaje w polu, a komunikat znika przy następnej zmianie tekstu w polu.”
- przypadek 2: „Wpisuję „1234567890123456789012345678901234567890X” (41 znaków): w polu nie ma „X”; po zatwierdzeniu na liście widać nazwę kończącą się na „0”, bez „X”.”
- dopisać przypadek 5: „Wpisuję „  czytanie  ” ze spacjami na początku i końcu: liczba nawyków się nie zmienia, widać komunikat „Taki nawyk już jest na liście”, tekst zostaje w polu; po wpisaniu kolejnego znaku komunikat znika.”
- dopisać przypadek 6: „Dodaję „Ćwiczenia”, potem wpisuję „ćwiczenia”: liczba nawyków się nie zmienia, widać komunikat „Taki nawyk już jest na liście”.”

#### U-03 — `wymagania/ZAK-01/REQ-001.md` — do poprawy

(a) „gotowe na następny wpis” nie ma miary; warunek sprawdza tylko, że pole jest puste. (b) „przyciskiem „Dodaj” albo klawiszem Enter” — nie wiadomo, czy sprawdzić trzeba oba sposoby, czy wystarczy jeden.

Gotowe brzmienie:

- treść: „Użytkownik dodaje nawyk, wpisując jego nazwę i zatwierdzając przyciskiem „Dodaj” albo klawiszem zatwierdzenia klawiatury telefonu. Nowy nawyk pojawia się na końcu listy. Po dodaniu pole nazwy jest puste.”
- warunek: „Na ekranie listy wpisuję „Czytanie” i zatwierdzam przyciskiem „Dodaj”: na liście widać „Czytanie” jako ostatnią pozycję, a pole nazwy jest puste. Wpisuję „Spacer” i zatwierdzam klawiszem zatwierdzenia klawiatury telefonu: lista pokazuje „Czytanie”, potem „Spacer”, a pole nazwy jest puste.”

Jeśli po dodaniu kursor ma zostać w polu (klawiatura otwarta), potrzebne jest osobne zdanie i sprawdzenie — to wybór operatora.

#### U-04 — `wymagania/ZAK-01/REQ-003.md` — do poprawy

(a) Zmiana samej wielkości liter („Woda” na „woda”) jest nierozstrzygnięta: według REQ-002 „woda” powtarza nazwę z listy (własną), a treść zwalnia z błędu tylko zatwierdzenie „bez zmiany”. (b) Przypadek 4 zakłada, że pole pokazuje bieżącą nazwę, ale treść tego nie mówi, a przypadek 1 nie mówi, czy „wpisuję” znaczy „zastępuję”. (c) Reguła pustej nazwy przy zmianie nazwy nie jest sprawdzana (REQ-002 sprawdza reguły tylko przy dodawaniu).

Gotowe brzmienie:

- do treści dopisać: „Pole zmiany nazwy pokazuje na początku bieżącą nazwę. Przy sprawdzaniu powtórzenia pomija się zmieniany nawyk, więc zmiana samej wielkości liter jest przyjmowana.”
- przypadek 1: „…wybieram „Zmień nazwę”, zastępuję treść pola tekstem „Spacer wieczorem” i zatwierdzam: …”; tak samo „zastępuję treść pola tekstem” w przypadkach 2 i 3.
- dopisać przypadek 5: „Przy „Woda” wybieram „Zmień nazwę”, czyszczę pole i zatwierdzam: na liście nadal jest „Woda”, widać komunikat „Podaj nazwę nawyku”.”
- dopisać przypadek 6: „Przy „Woda” wybieram „Zmień nazwę”, zastępuję treść pola tekstem „woda” i zatwierdzam: lista pokazuje „Czytanie”, „Spacer wieczorem”, „woda”, nie ma komunikatu o błędzie.”

#### U-05 — `wymagania/ZAK-01/REQ-004.md` — do poprawy

Nie jest sprawdzane usunięcie ostatniego nawyku ani ponowne dodanie nazwy, która była usunięta.

Gotowe brzmienie — dopisać przypadek 3: „Usuwam z potwierdzeniem „Czytanie” i „Woda”: lista jest pusta. Dodaję „Spacer”: lista pokazuje „Spacer”.”

#### U-06 — `wymagania/ZAK-01/REQ-005.md` — do poprawy

(a) Kryterium wydania nr 6 wymaga testu automatycznego na obu platformach; warunek tego nie mówi. (b) Warunek nie zastrzega zwykłego okna, a plan (R-07) doradza otwieranie kandydata w oknie prywatnym; w oknie prywatnym to sprawdzenie nie ma sensu (zob. rozdz. 4, punkt 2). (c) „Zamykam przeglądarkę” na telefonie można zrozumieć jako przejście do ekranu głównego.

Gotowe brzmienie — drugie i trzecie zdanie warunku zastąpić przez:

> W zwykłym (nie prywatnym) oknie zamykam kartę i przeglądarkę (usuwam ją z listy otwartych aplikacji), otwieram przeglądarkę i wchodzę pod ten sam adres: lista pokazuje „Czytanie”, „Spacer wieczorem”. Test automatyczny działa na obu platformach (PLT-A, PLT-B); zamknięciu przeglądarki odpowiada w nim zamknięcie strony i otwarcie nowej w tym samym profilu przeglądarki.

#### U-07 — `wymagania/ZAK-01/REQ-006.md` — do poprawy

(a) „Przy pierwszym zapisie listy” — pierwszym w ogóle czy pierwszym po każdym otwarciu strony? Warunek („dokładnie raz” po dodaniu pierwszego nawyku) pasuje do obu odczytań. (b) „nie jest pokazywana użytkownikowi jako błąd” nie rozstrzyga, czy jest pokazywana inaczej. (c) Tylko pierwszy test jest opisany jako „na obu platformach”.

Gotowe brzmienie (odczytanie „po każdym otwarciu strony”; wybór odczytania wiąże się z O-04):

- treść: „Przy pierwszym zapisie listy po każdym otwarciu strony aplikacja prosi przeglądarkę o trwałe przechowywanie danych strony (`navigator.storage.persist`), żeby przeglądarka nie usunęła ich sama. Odmowa przeglądarki albo brak tej funkcji nie zmienia działania aplikacji. Aplikacja nie pokazuje użytkownikowi wyniku prośby.”
- warunek, po drugim zdaniu dopisać: „Po dodaniu drugiego nawyku liczba wywołań nadal wynosi jeden. Po otwarciu strony od nowa i dodaniu nawyku prośba jest wywołana ponownie, dokładnie raz.”
- warunek, ostatnie zdanie: „Drugi test podstawia przeglądarkę, która odmawia, i trzeci przeglądarkę bez tej funkcji, oba na obu platformach: w obu nawyk jest na liście i nie ma żadnego komunikatu.”

#### U-08 — `wymagania/ZAK-01/REQ-007.md` — do poprawy

(a) Treść dotyczy każdego zapisu, a warunek sprawdza tylko dodanie; „lista wraca do ostatniego zapisanego stanu” przy zmianie nazwy i usunięciu nie jest sprawdzane. (b) Komunikat mówi „Spróbuj ponownie”, ale nie wiadomo, czy wpisana nazwa zostaje w polu. (c) Nie jest powiedziane, że test działa na obu platformach.

Gotowe brzmienie:

- do treści dopisać: „Przy nieudanym dodaniu wpisana nazwa zostaje w polu nazwy.”
- w warunku po „a lista pokazuje tylko „Czytanie”” dopisać: „, w polu nazwy zostaje „Spacer””.
- na końcu warunku dopisać: „Ten sam test dla zmiany nazwy („Czytanie” na „Lektura”) i dla usunięcia „Czytanie”: widać ten sam komunikat, lista pokazuje „Czytanie”, po otwarciu strony od nowa też. Testy działają na obu platformach (PLT-A, PLT-B).”

#### U-09 — `wymagania/ZAK-01/SCIEZKI.md` — do poprawy

(a) Kolumna „Wymagania” przy GS-02 pomija REQ-001, choć ścieżka dodaje „Woda”. (b) GS-02 i GS-03 nie nazywają stanu początkowego. (c) GS-03 nie nazywa konkretnego wyniku („taką, jak ją zostawiłem”), nie każe zamknąć karty i nie zastrzega zwykłego okna (jak U-06).

Gotowe brzmienie:

- GS-02, kroki: na początku dopisać „Stan po GS-01.”; kolumna „Wymagania”: „REQ-001, REQ-002, REQ-003, REQ-004”.
- GS-03, kroki: „Stan po GS-02, zwykłe (nie prywatne) okno. Zamykam kartę i przeglądarkę. Otwieram przeglądarkę i wchodzę pod adres aplikacji. Widzę „Czytanie”, „Spacer wieczorem”.”

### Klasa: do wiadomości operatora

#### O-01 — zestaw — wskaźnik budżetu

Wymagań jest 7, a wskaźnik dla REL-0.1 to „do 6” (plan, rozdz. 8; wskaźnik, nie blokada). REQ-007 (komunikat o nieudanym zapisie) nie jest nazwane w opisie funkcji; uznałem je za mieszczące się w „lista zostaje”. REQ-002 łączy w jednym pliku trzy reguły (długość, spacje, niepowtarzalność); po rozdzieleniu byłoby 9 plików. Do decyzji: przyjąć 7, rozdzielić REQ-002 czy coś odłożyć.

#### O-02 — `REQ-002.md`, `REQ-004.md` — decyzje produktowe, których nie ma w planie

Podpis zatwierdzi: limit 40 znaków; zakaz dwóch nawyków o tej samej nazwie, bez względu na wielkość liter; ciche obcinanie zbyt długiej nazwy zamiast komunikatu (zob. U-01); pytanie o potwierdzenie przed usunięciem; dosłowne teksty komunikatów. Nierozstrzygnięte zostaje, co liczy się jako znak (emoji może być liczone jako więcej niż jeden) oraz czy „Spacer  wieczorem” z dwiema spacjami w środku to ta sama nazwa co z jedną (według treści: inna).

#### O-03 — `REQ-006.md`, `REQ-007.md`, `REQ-005.md` — brak sprawdzenia na urządzeniu

REQ-006 i REQ-007 mają sprawdzenie wyłącznie automatyczne. Kryterium zlecenia wymaga sposobu sprawdzenia na urządzeniu, więc dosłownie go nie spełniają. Autor podaje powód (prośba nie daje widocznego wyniku; nieudanego zapisu nie da się wywołać na żądanie), a testy nazywają obserwowalny wynik, dlatego dałem „zweryfikowane”. Jeśli operator wymaga sprawdzenia na telefonie dla każdego wymagania, oba pliki trzeba odrzucić. Dodatkowo test automatyczny REQ-005 nie zamyka przeglądarki, tylko stronę; prawdziwe zamknięcie przeglądarki sprawdza wyłącznie operator na iPhonie (PLT-B), na PLT-A nikt.

#### O-04 — `REQ-006.md` — czy prośba faktycznie zmniejsza ryzyko R-02

REQ-006 spełnia plan (prośba jest), ale odmowa jest cicha: użytkownik nie dowie się, że jego dane nie są chronione przed usunięciem przez przeglądarkę, które plan nazywa najgorszym defektem. Według mojej ogólnej wiedzy, niesprawdzonej w tym przeglądzie, Safari w zwykłej karcie zwykle odmawia, a Chrome decyduje według tego, jak często strona jest używana, więc przy pierwszym zapisie odmowa jest prawdopodobna na obu platformach. Do decyzji: przyjąć to do REL-0.3 (plan liczy na ZAK-04), kazać ponawiać prośbę przy każdym otwarciu (propozycja w U-07), albo kazać informować użytkownika o odmowie.

#### O-05 — zestaw — elementy planu bez wymagania

Kryterium wydania nr 5 wymaga, żeby strona pokazywała commit i skrót z pliku wersji, a rozdz. 10 — napis „kandydat — nie wydanie” pod adresem podglądu. Żadne wymaganie ZAK-01 tego nie obejmuje, a plan nie mówi, czy należy to do ZAK-01, czy do ZAK-N1. REL-0.1 to tylko ZAK-01, więc po podpisie nic nie będzie tego wymagać od aplikacji. Do decyzji: dopisać wymaganie do ZAK-01 albo zapisać, że to ZAK-N1.

#### O-06 — zestaw — nieudany odczyt i pusta lista

Żadne wymaganie nie mówi, co aplikacja robi, gdy zapisanej listy nie da się odczytać albo jest uszkodzona (REQ-007 dotyczy tylko zapisu). Pokazanie wtedy pustej listy i nadpisanie jej przy następnym zapisie byłoby utratą danych z R-02. Żadne wymaganie nie mówi też, co widać przy pierwszym otwarciu, gdy lista jest pusta. Plan tego nie wymaga wprost; do decyzji, czy dopisać przed zamknięciem zakresu.

## 4. Czego nie dało się potwierdzić

1. Stan planu „zatwierdzony” potwierdza tylko `plan/BRAMKA-1.md`, rekord napisany przez autora planu, bez podpisanego tagu (sam rekord to odnotowuje). Skrót planu zgadza się z rekordem i ze zleceniem.
2. Zachowania przeglądarek, na których opierają się U-06, O-03 i O-04 (okno prywatne kasuje dane po zamknięciu; kiedy `navigator.storage.persist` dostaje zgodę), znam z ogólnej wiedzy; nie sprawdzałem ich w źródłach ani na urządzeniu.
3. Nie wiem, jak nazywa się klawisz zatwierdzenia na klawiaturze iPhone'a operatora dla tego pola (w REQ-001 jest „Enter”); w U-03 użyłem określenia „klawisz zatwierdzenia”.
4. Niczego nie uruchamiałem: aplikacji ani testów jeszcze nie ma w zakresie tego, co czytałem, więc wykonalność testów automatycznych opisanych w REQ-005 – REQ-007 (podstawienie przeglądarki, która odmawia; pamięć, która odrzuca zapis) oceniam tylko z opisu.
5. Nie wiem, czy mechanizm czytający tabelę wyników dopuszcza wynik `zweryfikowane` dla REQ-003, gdy REQ-002, na które się powołuje, jest `odrzucone`.
