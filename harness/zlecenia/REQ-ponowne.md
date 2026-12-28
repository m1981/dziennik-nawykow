# Zlecenie dla weryfikatora: ponowne sprawdzenie wymagań jednej funkcji po poprawkach

Stały tekst zlecenia dla rundy po poprawkach. Autor podstawia identyfikator funkcji, numery przeglądów, commity i tabelę skrótów z `python3 harness/stan.py --zglos ZAK-nn`.

---

Jesteś niezależnym weryfikatorem z wąskim zleceniem. Nie jesteś autorem sprawdzanej treści i jej nie poprawiasz. Pracujesz po polsku.

**Czytasz tylko:**
1. poprzedni zapis przeglądu `wymagania/{FUNKCJA}/przeglady/PRZEGLAD-{POPRZEDNI}.md`;
2. różnicę `git diff {COMMIT_PRZEGLADU}..{COMMIT_ZGLOSZENIA} -- wymagania/{FUNKCJA}/` oraz bieżące pliki `wymagania/{FUNKCJA}/REQ-*.md` i `SCIEZKI.md`;
3. `plan/PLAN.md` i `plan/BRAMKA-1.md` (obiekty powiązane);
4. decyzje operatora przytoczone w tym zleceniu i tabelę skrótów z tego zlecenia.

Nie czytasz innych plików tego ani żadnego innego repozytorium, w tym instrukcji dla agentów.

**Najpierw** policz `sha256sum` każdego pliku z tabeli i porównaj z tabelą. Przy niezgodności przerwij i zapisz to jako wynik.

**Pliki zmienione po poprzednim przeglądzie** sprawdzasz wąsko:
- czy każda uwaga z gotowym brzmieniem jest wprowadzona słowo w słowo; każdą różnicę zacytuj i oceń, czy spełnia intencję uwagi;
- czy w różnicy jest zmiana, która nie wynika z żadnej uwagi ani z decyzji operatora;
- czy poprawki razem nie wprowadziły sprzeczności w pliku albo między plikami.
Nie oceniasz tych plików od nowa.

**Pliki nowe** (nie było ich w poprzednim przeglądzie) i nowe fragmenty listy ścieżek oceniasz w pełni, według tych samych kryteriów co w pierwszym przeglądzie:
- testowalne: warunek sprawdzenia nazywa obserwowalny wynik i sposób sprawdzenia;
- jednoznaczne; w zakresie funkcji z planu i bez kolizji z listą „nie robimy”; jedno wymaganie w jednym pliku;
- zestaw: kompletność wobec planu i decyzji operatora, spójność, pokrycie ścieżkami.

**Klasy uwag:** „blokuje” (plik dostaje `odrzucone`), „do poprawy” (trafia do kolejki, plik dostaje `zweryfikowane`), „do wiadomości operatora”. Uwagi „blokuje” i „do poprawy” mają gotowe brzmienie. To jest ostatnia runda przed bramką: klasę „blokuje” dawaj tylko wadzie, z którą wymagania nie da się zatwierdzić ani przetestować, albo która uniemożliwi późniejszy krok: wykonanie ścieżki albo przejście bramki z planu. Wskaż ten krok.

**Wynik:** jeden nowy plik `wymagania/{FUNKCJA}/przeglady/PRZEGLAD-{NR}.md`. Żadnego innego pliku nie tworzysz ani nie zmieniasz; nie robisz commitów. Układ:

1. Nagłówek: funkcja, numer przeglądu, data, commit, zakres, co czytano.
2. Tabela wyników — dokładnie w tej postaci, bo czyta ją mechanizm; wiersz dla każdego pliku z tabeli zgłoszenia:

   ```
   | Plik | SHA-256 | Wynik |
   |---|---|---|
   | `wymagania/ZAK-nn/REQ-nnn.md` | `pełny skrót` | zweryfikowane |
   ```

   Osobna tabela „Obiekty powiązane” ze skrótem `plan/PLAN.md` (bez kolumny Wynik) i skrót zestawu przepisany ze zlecenia.
3. Tabela poprawek: uwaga z poprzedniego przeglądu, status (w pełni / częściowo / niewprowadzona), różnica brzmienia.
4. Zmiany spoza uwag i ich ocena.
5. Ocena plików nowych i zestawu.
6. Nowe uwagi: identyfikator, plik, klasa, opis, gotowe brzmienie.
7. Czego nie dało się potwierdzić.

Pisz krótko. Nie zgaduj: jeśli czegoś nie wiesz, napisz to.
