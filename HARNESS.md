# Jak się pracuje w tym repozytorium (szkielet harnessu v0)

Ta instrukcja jest dla każdego, kto tu pracuje: agenta piszącego treść, agenta sprawdzającego i operatora. Reguły pochodzą z modelu stanu (repozytorium procesu `m1981/iso-29110-5-1`, `interpretations/harness/model-stanu.md`, wersja 0.8); tu jest tylko to, co potrzebne do pracy.

## Role

| Rola | Co robi | Czego nie robi |
|---|---|---|
| Autor (agent) | pisze plan, wymagania, architekturę albo kod | nie zmienia stanów, nie pisze zapisów przeglądu; w rekordzie bramki tylko wkleja dosłownie pytanie i odpowiedź operatora |
| Autor testów (agent, inna sesja niż autor kodu) | pisze testy z treści wymagania, przed kodem | nie pisze testów z kodu; nie pisze kodu, który te testy sprawdzają |
| Weryfikator (agent, nowa sesja) | czyta tylko pliki wskazane w zleceniu i pisze zapis przeglądu | nie poprawia sprawdzanej treści |
| Mechanizm (`harness/stan.py`, CI) | liczy skróty, sprawdza reguły, wylicza stany | nie ocenia treści |
| Operator | zatwierdza w bramkach; tylko on otwiera ponownie rzecz zatwierdzoną | — |

## Zasady

1. **Stanu nikt nie wpisuje.** Stan obiektu wylicza `python3 harness/stan.py` z trzech rzeczy: treści pliku, zapisów przeglądu i rekordów bramek.
2. **Skrót treści.** Skrótem obiektu jest SHA-256 całego pliku. Plik obiektu zawiera wyłącznie treść; stan i dowody leżą w innych plikach.
3. **Zmiana treści cofa stan.** Po zmianie pliku jego przegląd przestaje się liczyć. Zmiana pliku objętego podpisem jest błędem kontroli; taką rzecz otwiera ponownie tylko operator.
4. **Odrzucona treść nie wraca.** Treści o skrócie odrzuconym w przeglądzie nie zgłasza się ponownie bez zmiany.
5. **Gałęzie.** Praca powstaje na gałęziach roboczych. Plan, wymagania i architektura trafiają do `main` tylko po zatwierdzeniu przez operatora. Kod i narzędzia: po testach i przeglądzie bez uwag „blokuje” (punkt 7 niżej).

## Układ plików

| Ścieżka | Co to jest |
|---|---|
| `plan/PLAN.md` | plan; `plan/BRAMKA-1.md` to rekord jego zatwierdzenia; `plan/przeglady/` to zapisy przeglądów |
| `wymagania/ZAK-nn/REQ-nnn.md` | jedno wymaganie w jednym pliku |
| `wymagania/ZAK-nn/SCIEZKI.md` | lista głównych ścieżek funkcji (plan, rozdz. 5) |
| `wymagania/ZAK-nn/przeglady/PRZEGLAD-nn.md` | zapis przeglądu wymagań funkcji |
| `wymagania/ZAK-nn/BRAMKA-2.md` | rekord bramki 2: zatwierdzenie wymagań funkcji |
| `architektura/ARCH-nnn.md` | budowa funkcji; `architektura/BRAMKA-2a.md` to rekord jej zatwierdzenia; `architektura/przeglady/` to zapisy przeglądów, także kodu |
| `wyglad/ZAK-nn/` | makieta wybrana przez operatora |
| `harness/` | mechanizm, jego testy i teksty zleceń dla weryfikatora |

Identyfikatory: CEL-01, ZAK-01, REQ-001, ARCH-001, DES-001, TC-001, PRB-001, REL-0.1. Numer wymagania jest jeden w całym repozytorium i nie wraca do użycia.

## Plik wymagania

```
# REQ-001 — krótki tytuł

- Funkcja: ZAK-01

## Treść

Co użytkownik może zrobić albo co aplikacja robi, językiem użytkownika.

## Warunek sprawdzenia

Obserwowalny wynik i sposób sprawdzenia na urządzeniu.
```

## Zapis przeglądu i rekord bramki

Zapis przeglądu zawiera tabelę `| Plik | SHA-256 | Wynik |`, w której wynik każdego pliku to `zweryfikowane` albo `odrzucone`. Rekord bramki 2 zawiera tabelę `| Plik | SHA-256 |` ze wszystkimi wymaganiami funkcji i jej listą ścieżek oraz słowa operatora przytoczone dosłownie. Podpis musi obejmować dokładnie bieżący zbiór wymagań funkcji: to zamyka jej zakres.

## Kolejność pracy nad funkcją

1. Autor pisze wymagania i listę ścieżek na gałęzi roboczej.
2. `python3 harness/stan.py --zglos ZAK-nn` wypisuje skróty zgłaszanej treści.
3. Weryfikator dostaje zlecenie z `harness/zlecenia/` i te skróty; pisze zapis przeglądu.
4. Poprawki z gotowym brzmieniem autor wprowadza słowo w słowo. Potem jest jedna wąska runda sprawdzenia: tylko różnica i zgodność z brzmieniem z przeglądu. Uwagi z tej rundy, które nie blokują, trafiają do kolejki, nie do treści. Uwaga, której niepoprawienie uniemożliwia wykonanie kroku ścieżki albo przejście bramki opisanych w planie lub w modelu stanu, ma klasę „blokuje”, nawet jeśli nie przeszkadza w bieżącym zatwierdzeniu; recenzent wskazuje w uwadze ten krok.
5. Operator zatwierdza zestaw w bramce 2; powstaje rekord i gałąź trafia do `main`.
6. **Architektura.** Autor pisze `ARCH-nnn.md`, weryfikator sprawdza ją według `harness/zlecenia/ARCH.md`, operator zatwierdza w bramce 2a. Skrót stoi w pytaniu, a pytanie dotyczy jednej rzeczy; w odpowiedzi wystarczy „zatwierdzam”.
7. **Przyrost**, w kolejności z architektury (rozdz. 7). Autor testów pisze testy z wymagania i pokazuje, że oblewają. Autor kodu pisze kod. Weryfikator sprawdza kod i testy według `harness/zlecenia/KOD.md`. Gotowe: CI przechodzi, a przegląd nie ma uwag „blokuje”. Przyrost rozlicza się tylko tymi krokami ścieżek, których funkcje już istnieją. Taki kod trafia do `main` bez pytania operatora („d28 tak”, 2026-12-28); zgoda na wydanie i próba na telefonie zostają jego.
8. **Próba na telefonie.** Operator otwiera adres podglądu i przechodzi ścieżki przyrostu. Zapis: ścieżka, wersja i paczka ze strony, telefon, dosłowne słowa, data. „OK” bez wersji nie jest dowodem.
9. **Kandydat, bramka 4.** Kryteria: plan, rozdz. 5. Bez próby na telefonie operatora wydania nie ma.
10. **Wydanie, bramka 5.** Operator odbiera, CI publikuje tę samą paczkę pod adresem wydania. Wydania się nie zmienia; poprawka to następne wydanie.

| Bramka | Co zatwierdza operator | Rekord |
|---|---|---|
| 1 | plan | `plan/BRAMKA-1.md` |
| 2 | wymagania i ścieżki funkcji | `wymagania/ZAK-nn/BRAMKA-2.md` |
| 2a | architekturę | `architektura/BRAMKA-2a.md` |
| 3 | zmianę rzeczy wydanej | nieużywana do pierwszego wydania |
| 4 | kandydata, po próbie na telefonie | powstanie przy REL-0.1 |
| 5 | wydanie | powstanie przy REL-0.1 |
| 6 | czy cel osiągnięty | odłożona, plan, rozdz. 1 |

## Do zrobienia przed REL-0.1

Lista z przeglądu spójności z 2026-12-28. Rzeczy zatwierdzonych nie zmieniamy po cichu; stoją tu, dopóki operator nie otworzy ich ponownie.

| Co | Dlaczego | Kiedy |
|---|---|---|
| Pełne GS-03 i REQ-005 | w kroku 2 sprawdzone tylko ze stanem po GS-01, bo zmiana nazwy i usuwanie powstają w kroku 3 | krok 3 |
| Krótka próba na iPhonie po kroku 2: 6 nawyków klawiszem klawiatury, zamknięcie Safari zaraz po dodaniu, ponowne otwarcie | sprawdza decyzję A-5 (`localStorage`) i to, czy pole nie chowa się pod klawiaturą | teraz |
| Co z tekstem w polu i komunikatem, gdy po powrocie dane znów są czytelne | ARCH-001 mówi tylko „do udanego odczytu” | krok 4 |
| Pole dodawania czyści się tylko po udanym dodaniu, a nie po każdym `zapisane` | ARCH-001, rozdz. 2, mówi szerzej niż REQ-001; wygrywa wymaganie | krok 3 |
| Zmiana nazwy nawyku usuniętego w drugiej karcie: ustalić komunikat | ARCH-001 nie mówi, co z wpisanym tekstem | krok 3 |
| Raport gotowości i stan „przetestowane” liczone przez program | żądają ich kryteria 1 i 3 planu, a nic ich nie tworzy | przed kandydatem |
| Publikacja wydania: `app/`, przekierowanie, `podglad/` obok; kontrola „jest już wydanie” tylko przy publikacji | dziś CI odrzuci każdą zmianę kodu po pierwszym wydaniu | przed bramką 5 |
| Ponowne otwarcie planu: uwagi W3, wyjątek dla ZAK-04 w CI, warunki startu próby na iPhonie | zapowiedziane „po bramce 2a” | przed wymaganiami REL-0.2 |
| `stan.py`: rekord odmowy, ponowne otwarcie, drugi plik architektury, rekord bez skrótu, odrzucone `SCIEZKI.md` | program zgłasza błąd albo milczy; najpierw testy tych przypadków | przed wymaganiami REL-0.2 |

## Czego szkielet v0 jeszcze nie pilnuje

Te braki są znane i zapisane jako obserwacje procesu; do ich usunięcia reguły opierają się na rzetelności uczestników.

- **Podpis operatora** to jego słowa przytoczone w rekordzie bramki, nie podpisany tag na chronionej gałęzi (założenie Z4 modelu).
- **Tożsamości.** Autor, weryfikator i mechanizm zapisują pod jedną tożsamością; z historii nie widać, kto napisał zapis przeglądu (Z1, Z3, Z7).
- **Pliki mechanizmu nie są chronione** przed zmianą przez autora (Z1).
- **Weryfikatora uruchamia sesja nadrzędna (oficer)** na stałe polecenie operatora, nie CI (Z3).
- **Anulowanie wymagania** nie jest obsłużone.
- Mechanizm zna plan, wymagania i zgodność ARCH-001 z rekordem bramki 2a. Nie czyta przeglądów planu i architektury. Testy, problemy i wydania dojdą z kolejnymi krokami.
- Szkic na `main` nie jest błędem kontroli.
