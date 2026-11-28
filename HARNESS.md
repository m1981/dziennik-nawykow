# Jak się pracuje w tym repozytorium (szkielet harnessu v0)

Ta instrukcja jest dla każdego, kto tu pracuje: agenta piszącego treść, agenta sprawdzającego i operatora. Reguły pochodzą z modelu stanu (repozytorium procesu `m1981/iso-29110-5-1`, `interpretations/harness/model-stanu.md`, wersja 0.8); tu jest tylko to, co potrzebne do pracy.

## Role

| Rola | Co robi | Czego nie robi |
|---|---|---|
| Autor (agent) | pisze treść obiektów: plan, wymagania, architekturę, projekt, testy, kod | nie zmienia stanów, nie pisze zapisów przeglądu, nie pisze rekordów bramek za operatora |
| Weryfikator (agent, nowa sesja) | czyta tylko pliki wskazane w zleceniu i pisze zapis przeglądu | nie poprawia sprawdzanej treści |
| Mechanizm (`harness/stan.py`, CI) | liczy skróty, sprawdza reguły, wylicza stany | nie ocenia treści |
| Operator | zatwierdza w bramkach; tylko on otwiera ponownie rzecz zatwierdzoną | — |

## Zasady

1. **Stanu nikt nie wpisuje.** Stan obiektu wylicza `python3 harness/stan.py` z trzech rzeczy: treści pliku, zapisów przeglądu i rekordów bramek.
2. **Skrót treści.** Skrótem obiektu jest SHA-256 całego pliku. Plik obiektu zawiera wyłącznie treść; stan i dowody leżą w innych plikach.
3. **Zmiana treści cofa stan.** Po zmianie pliku jego przegląd przestaje się liczyć. Zmiana pliku objętego podpisem jest błędem kontroli; taką rzecz otwiera ponownie tylko operator.
4. **Odrzucona treść nie wraca.** Treści o skrócie odrzuconym w przeglądzie nie zgłasza się ponownie bez zmiany.
5. **Gałęzie.** Praca powstaje na gałęziach roboczych. Do `main` trafia tylko to, co zatwierdził operator.

## Układ plików

| Ścieżka | Co to jest |
|---|---|
| `plan/PLAN.md` | plan; `plan/BRAMKA-1.md` to rekord jego zatwierdzenia; `plan/przeglady/` to zapisy przeglądów |
| `wymagania/ZAK-nn/REQ-nnn.md` | jedno wymaganie w jednym pliku |
| `wymagania/ZAK-nn/SCIEZKI.md` | lista głównych ścieżek funkcji (plan, rozdz. 5) |
| `wymagania/ZAK-nn/przeglady/PRZEGLAD-nn.md` | zapis przeglądu wymagań funkcji |
| `wymagania/ZAK-nn/BRAMKA-2.md` | rekord bramki 2: zatwierdzenie wymagań funkcji |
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

## Czego szkielet v0 jeszcze nie pilnuje

Te braki są znane i zapisane jako obserwacje procesu; do ich usunięcia reguły opierają się na rzetelności uczestników.

- **Podpis operatora** to jego słowa przytoczone w rekordzie bramki, nie podpisany tag na chronionej gałęzi (założenie Z4 modelu).
- **Tożsamości.** Autor, weryfikator i mechanizm zapisują pod jedną tożsamością; z historii nie widać, kto napisał zapis przeglądu (Z1, Z3, Z7).
- **Pliki mechanizmu nie są chronione** przed zmianą przez autora (Z1).
- **Weryfikatora uruchamia sesja nadrzędna (oficer)** na stałe polecenie operatora, nie CI (Z3).
- **Anulowanie wymagania** nie jest obsłużone.
- Mechanizm zna tylko plan i wymagania; architektura, projekt, testy, problemy i wydania dojdą z kolejnymi krokami.
