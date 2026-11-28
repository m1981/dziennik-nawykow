# Przegląd planu nr 3 — sprawdzenie zmian po przeglądzie nr 2

**ZMIANY ZGODNE**

## 1. Nagłówek

| Pole | Wartość |
|---|---|
| Obiekt | PLAN (`plan/PLAN.md`) |
| Zakres | wyłącznie różnica `65badf4..3b2e3dc` w `plan/PLAN.md` i wprowadzenie uwag V-01–V-19 z `PLAN-przeglad-02.md`; plan nie był oceniany od nowa |
| Gałąź i commit | `plan/wstepny`, 3b2e3dc (`3b2e3dcc28f50ee5043e3903317ecbecc96383cc`); drzewo robocze czyste, treść pliku zgodna z commitem |
| Skrót SHA-256 sprawdzanej treści | `f3a0e434f1239890f3b09656760d5a95dcf68f862d80d483b75b60d2ac1410ad` |
| Skrót wersji wyjściowej (65badf4) | `42eef44eb20508794f6ee2dc5b77a88e56d60f803f6c2c2d3e8a2a30d8a66930` — zgodny z przeglądem nr 2 |
| Data | 2026-11-28 |
| Rola | weryfikator z wąskim zleceniem; nie jest autorem planu ani poprawek |
| Co czytano | `plan/przeglady/PLAN-przeglad-02.md`, różnicę `65badf4..3b2e3dc`, `plan/PLAN.md` (3b2e3dc). Nic więcej; źródeł z sieci nie sprawdzano ponownie |

## 2. Wynik

**ZMIANY ZGODNE.** Uwagi V-01–V-12: 12 wprowadzonych w pełni, 0 częściowo, 0 niewprowadzonych. Dziesięć jest słowo w słowo; dwie (V-05, V-07) odchodzą od brzmienia, a intencja jest spełniona. Nowych sprzeczności blokujących brak. Odwołania i tabele są poprawne.

Dwie rzeczy, których nie mogłem potwierdzić:

1. Odwołanie w rozdz. 11 do repozytorium `m1981/iso-29110-5-1`, pliku `interpretations/harness/scenariusze.md` i commitu `03b1767` (poza zakresem czytania). Nie wiem, czy plik i commit istnieją ani czy opisują „kampanię scenariuszy 1–3”.
2. To, czy rekord bramki 1 ma miejsce na telefon operatora i wariant dostarczenia (rekord jeszcze nie istnieje, a jego formy nie czytałem). Od tego zależy, czy V-05 jest spełniona w praktyce (W3-05).

Nowych uwag: 10 (blokujących 0, do poprawy 4, do wiadomości 6). Żadna nie wymaga zmiany planu przed bramką 1. Każda zmiana treści zmieni skrót; uwagi „do poprawy” można wprowadzić przy ponownym otwarciu planu po bramce 2a, które plan już przewiduje (rozdz. 6, R-04) — o terminie decyduje operator.

## 3. Tabela A — uwagi V-01–V-12

Numery wierszy dotyczą pliku w commicie 3b2e3dc.

| ID | Status | Miejsce w planie | Różnica brzmienia i ocena |
|---|---|---|---|
| V-01 | w pełni | rozdz. 9, R-07 (w. 115) | słowo w słowo |
| V-02 | w pełni | rozdz. 9, R-03, kolumna „Co z nim robimy” (w. 111) | słowo w słowo; skutek uboczny: W3-01 |
| V-03 | w pełni | rozdz. 5, kryterium 3 (w. 54) | słowo w słowo |
| V-04 | w pełni | rozdz. 5, kryterium 5 (w. 56) | słowo w słowo |
| V-05 | w pełni, inne brzmienie | rozdz. 2, akapit pod tabelą (w. 30); rozdz. 12, ostatni akapit (w. 149) | Propozycja: „Telefon operatora: (wpisuje operator: iPhone albo Android, wersja systemu).” Jest: „Telefon operatora (iPhone albo Android, wersja systemu): operator podaje go przy podpisie w bramce 1, a zapis trafia do rekordu bramki, nie do treści planu.” Dwa pozostałe zdania (druga platforma tylko w CI; oznaczenie w rekordzie wydania) są słowo w słowo. Intencja spełniona: plan mówi wprost, że jedna platforma nie ma dowodu z prawdziwego urządzenia, a to, która, jest ustalane przy podpisie. Zmiana ma sens (skrót planu nie zmienia się po wpisie operatora). Cena: z samej treści planu nie wynika, która platforma jest „druga”; warunek w W3-05. |
| V-06 | w pełni | rozdz. 6, wiersze 1–4 tabeli (w. 65–68) | słowo w słowo; kolumny „Miara” i „Próg” w wierszach 3–4 odwrócone zgodnie z uwagą |
| V-07 | w pełni, inne brzmienie | rozdz. 11, akapit 1 (w. 136) | Pola do uzupełnienia wypełnione: „opisana w repozytorium `m1981/iso-29110-5-1`, plik `interpretations/harness/scenariusze.md` w wersji z commitu `03b1767`” (istnienia nie potwierdzono, W3-06). Propozycja: „REL-0.3 jest wtedy (kończone równolegle albo wstrzymane — rozstrzyga operator)”. Jest: „REL-0.3 jest wtedy kończone równolegle albo wstrzymane — rozstrzyga operator w chwili przejścia.” Autor nie wybrał wariantu, tylko zapisał, kto i kiedy wybiera. Intencja spełniona (plan mówi, co dzieje się z REL-0.3: decyzja operatora przy przejściu); skutek w W3-07. Zdanie o liście usterek słowo w słowo. Z opisu uwagi zostały bez wskazania „pierwsza kampania scenariuszy” i „SC-01” (W3-04); proponowane brzmienie ich nie obejmowało. |
| V-08 | w pełni | rozdz. 11, akapit 3 (w. 140) | słowo w słowo |
| V-09 | w pełni | rozdz. 4, REL-0.2 (w. 47) | słowo w słowo |
| V-10 | w pełni | rozdz. 1, CEL-01 (w. 17) | słowo w słowo; skutek uboczny: W3-01 |
| V-11 | w pełni | rozdz. 10, wiersze H1 i H2 (w. 125–126), zdanie o `git log` (w. 132) | Trzy komórki i zdanie o autorach i licencji słowo w słowo. Zdanie stoi po akapicie „Dlaczego H1”, nie bezpośrednio pod tabelą — bez znaczenia. Autor przepisał też akapit „Dlaczego H1” (lista C, poz. 4); skutek uboczny w R-01: W3-02. |
| V-12 | w pełni | rozdz. 10, akapit 2 (w. 121) | słowo w słowo |

## 4. Lista B — uwagi do wiadomości V-13–V-19

- **V-13** — wprowadzona: R-03, kolumna „Ryzyko”: „w CI praca bez sieci jest sprawdzana tylko na PLT-A” (skutek: W3-08).
- **V-14** — wprowadzona, w innym miejscu niż w propozycji: opis zasad Safari i Chrome jest w kolumnie „Ryzyko” R-02, prośba o trwałą pamięć w „Co z nim robimy” (lista C, poz. 5).
- **V-15** — wprowadzona słowo w słowo (rozdz. 9, założenia). Trwałości załączników wydania nadal nikt nie sprawdził (tak jak w przeglądzie nr 2).
- **V-16** — niewprowadzona (brak wiersza ZAK-N1 w rozdz. 8).
- **V-17** — wprowadzona: „odhaczanie dni wstecz” dopisane do punktu „nawyki inne niż codzienne” w rozdz. 7; ZAK-04 w nowym brzmieniu słowo w słowo.
- **V-18** — bez zmiany w planie, zgodnie z propozycją.
- **V-19** — wprowadzona częściowo: (1) rozdz. 12, punkt 1 słowo w słowo; (2) wspierane wersje systemów dopisane w rozdz. 2 (W3-03). Niewprowadzone: (3) cofnięcie wydania pod stałym adresem; (4) kim są dwie pozostałe osoby i jakie mają telefony.

## 5. Lista C — zmiany spoza uwag V-xx

1. **Tabela nagłówkowa** (w. 6, 8, 9): nowy „Stan”, „Poprzednia wersja” → „Poprzednie wersje”, nowy „Następny krok”. Spójne: ścieżka `przeglady/PLAN-przeglad-02.md` jest poprawna względem `plan/`, skrót `42eef44e…` zgadza się z przeglądem nr 2. Nie dotyka żadnej uwagi. Zastrzeżenie: W3-10.
2. **Rozdz. 2, zdanie o telefonie operatora** (w. 30): odstępstwo od V-05 opisane w tabeli A. Spójne z tabelą platform („własny telefon, jeśli ma…”), z rozdz. 6, wiersz 4 („na telefonie operatora”) i z rozdz. 12. V-05 nie jest osłabiona co do treści: fakt nadal jest ustalany przy podpisie i wiąże rekord wydania. Jest osłabiona co do miejsca: plan przestaje być samowystarczalny i wszystko zależy od tego, czy zapis rzeczywiście trafi do rekordu bramki 1. Plan nie mówi, że bez tego zapisu podpis jest niepełny (W3-05).
3. **Rozdz. 12, ostatni akapit** (w. 149): „Przy podpisie operator podaje też wybrany wariant (punkt 2) oraz typ i wersję systemu własnego telefonu (rozdz. 2). Oba zapisy trafiają do rekordu bramki 1.” Spójne z punktem 2 i z rozdz. 2; odwołania poprawne. Dla wariantu to doprecyzowanie, nie zmiana (wariant i tak był rozstrzygany podpisem). Ocena jak w poz. 2.
4. **Rozdz. 10, akapit „Dlaczego H1”** (w. 130): „kod próbnej aplikacji nie zawiera niczego poufnego. Jeśli operator nie chce publicznego repozytorium…” → „kod aplikacji jest jawny w każdym wariancie z adresem, bo to pliki strony. Różnica między wariantami dotyczy historii i zapisu procesu. Jeśli operator nie chce ich ujawniać…”. Nie było tego w proponowanym brzmieniu, ale wynika z opisu V-11 (pkt 1) i jest zgodne z nowymi komórkami H1 i H2. Wzmacnia V-11.
5. **R-02** (w. 110): poza brzmieniem z V-14 autor usunął z „Ryzyka” słowa „której użytkownik długo nie otwierał albo której nie dodał do ekranu głównego; zasady różnią się między platformami”, usunął z „Co z nim robimy” zadanie „Sprawdzić zasady obu platform przed architekturą” i dopisał „na iPhonie” do „ZAK-04 zmniejsza ryzyko”. Spójne: zasady są teraz zapisane wprost, więc zadanie ich sprawdzenia jest wykonane (przegląd nr 2, d1–d6). Zawężenie „na iPhonie” jest zgodne z V-14 (Chrome nie usuwa danych z upływem czasu). Koszt ZAK-04 na iPhonie jest w R-03 (V-02), R-02 do niego nie odsyła — bez wady.
6. **Rozdz. 11**: jeden akapit rozdzielony na dwa; „kampania 1” → „pierwsza kampania scenariuszy” (w. 138); dopisane „w chwili przejścia” (w. 136). Zmiana nazwy nie usuwa braku wskazanego w V-07 (W3-04). Reszta w tabeli A.

Innych zmian w różnicy nie ma: 34 wiersze dodane, 21 usuniętych, wszystkie przypisane do V-xx albo do pozycji 1–6.

## 6. Lista D — sprzeczności, odwołania, tabele

**Odwołania — poprawne.** Sprawdzone wszystkie wystąpienia w pliku:

- rozdziały: 2, 7, 9, 10, 11 istnieją i zawierają to, do czego się odsyła (rozdz. 7 ma „import i eksport danych”; rozdz. 9 to założenia i ryzyka; „punkt 2” w rozdz. 12 to wariant dostarczenia);
- kryteria: „kryteria 3–5” i „kryterium 6” w rozdz. 11 zgadzają się z treścią rozdz. 5 (3–5: paczka, testy, adres podglądu; 6: trwałość danych i przejście między wydaniami);
- ryzyka: R-01–R-07 istnieją, numeracja ciągła, R-07 dopisane na końcu; „R-01–R-03 i R-07” w rozdz. 11 trafia w ryzyka związane z przeglądarką i adresem strony;
- funkcje i wydania: ZAK-01–ZAK-04, ZAK-N1, REL-0.1–REL-0.3 bez zmian w przypisaniu; „ZAK-01–03” w ZAK-04 i „(ZAK-03)” w CEL-01 poprawne (widok 30 dni jest w ZAK-03); „REL-0.2 albo nowszego” zgodne z rozdz. 4 (odhaczanie od REL-0.2);
- warianty: H1–H4 bez zmian; „H1 i H2” w R-07 poprawne (oba to strona z repozytorium);
- platformy: PLT-A w R-03 poprawne (Chromium);
- bramki: 1, 2, 2a, 4, 5, 6 użyte spójnie; „po bramce 5” w kryterium 3 i „przeszło bramkę 5” w rozdz. 11 znaczą to samo.

**Tabele Markdown — poprawne.** Liczba kolumn zgodna w każdym wierszu każdej tabeli (policzono mechanicznie, z pominięciem treści w odwrotnych apostrofach): nagłówkowa 2; rozdz. 1 — 3; rozdz. 2 — 4; rozdz. 3 — 4; rozdz. 4 — 3; rozdz. 6 — 4; rozdz. 8 — 4; rozdz. 9 — 4; rozdz. 10 — 4. W zmienionych komórkach nie ma znaku `|`.

**Sprzeczności blokujących — brak.** Napięcia powstałe przez poprawki:

- CEL-01 (próba od REL-0.2) i R-03 (uczestnik z iPhone'em zaczyna po dodaniu do ekranu głównego, a to ZAK-04 w REL-0.3) — W3-01;
- R-01 („może wymagać płatnego planu”) i koszt H2 („płatny plan konta”) — W3-02;
- kryterium 4 („na obu platformach”) i R-03 („praca bez sieci tylko na PLT-A”) dla REL-0.3 — W3-08;
- „złożyło… bez przekształcania” (kryterium 3) i „zbudowana przez CI”, „Budowanie paczki” (rozdz. 10 i 8) — W3-09.

Bez sprzeczności, ale z konsekwencją dla architektury: kryterium 3 wymaga tej samej paczki bajt w bajt pod oboma adresami, a R-07 osobnych nazw danych i pamięci podręcznej dla podglądu. Da się to pogodzić tylko wtedy, gdy strona wyprowadza nazwy w czasie działania z adresu albo z pliku wersji. Oba brzmienia pochodzą z przeglądu nr 2; nic do zmiany w planie.

## 7. Nowe uwagi

Klasy: **blokuje** / **do poprawy** / **do wiadomości**. Blokujących brak.

| ID | Klasa | Opis | Gotowe brzmienie |
|---|---|---|---|
| W3-01 | do poprawy | Dwie poprawki razem nie mówią, od kiedy liczy się próba uczestnika z iPhone'em. CEL-01 (V-10): próba pod adresem „REL-0.2 albo nowszego”. R-03 (V-02): taki uczestnik „zaczyna 14 dni dopiero po dodaniu aplikacji do ekranu głównego”, a dodanie do ekranu głównego to ZAK-04, czyli REL-0.3. Na REL-0.2 da się dodać stronę z menu Safari, ale to zachowanie nie jest wtedy wymaganiem ani nie jest testowane, a jego skutek zależy od wersji iOS (przegląd nr 2, e2; nie sprawdzałem ponownie). | R-03, ostatnie zdanie: „Uczestnik próby z iPhone'em zaczyna 14 dni dopiero po dodaniu aplikacji do ekranu głównego, czyli od REL-0.3; do tego czasu jego dni nie liczą się do miary CEL-01.” Wariant, jeśli operator woli wcześniejszy start: „…do ekranu głównego; przed REL-0.3 robi to z menu Safari, a to zachowanie nie jest wtedy objęte wymaganiami ani testami.” Wybór należy do operatora. |
| W3-02 | do poprawy | Po V-11 koszt H2 brzmi stanowczo („płatny plan konta (strony z repozytorium prywatnego nie ma w planie darmowym)”), a R-01 nadal warunkowo: „Strona z prywatnego repozytorium może wymagać płatnego planu”. Przed poprawką oba miejsca były warunkowe. | R-01, kolumna „Ryzyko”: „Adres podglądu wymaga miejsca, które udostępnia stronę. Strona z prywatnego repozytorium wymaga płatnego planu konta; alternatywą jest repozytorium publiczne albo usługa zewnętrzna.” |
| W3-03 | do poprawy | Rozdz. 2: „Wspierane wersje systemów to wersje na telefonach uczestników próby, zapisane w raporcie.” Plan zna raport gotowości (wytwarza go CI dla kandydata), rekord wydania i rekord bramki; nie wiadomo, o który dokument chodzi. Raport gotowości powstaje przed próbą, więc wersji telefonów uczestników mieć nie może. Nie mogę potwierdzić, co autor miał na myśli. | „Wspierane wersje systemów to wersje na telefonach uczestników próby, zapisane w rekordzie wydania, pod którego adresem biegnie próba.” Jeśli autor miał na myśli inny dokument, należy go nazwać. |
| W3-04 | do poprawy | V-07 wskazywała, że „kampania 1” i „SC-01” nie są zdefiniowane. Wskazanie pliku dostała tylko „kampania scenariuszy 1–3”. „Kampania 1” zmieniła się w „pierwszą kampanię scenariuszy” bez wskazania, a „Scenariusz SC-01” w REL-0.1 (rozdz. 4) został bez zmian. Nie jest też jasne, czy „pierwsza kampania” to ta sama co „kampania scenariuszy 1–3”. | Rozdz. 11, akapit 2: „W etapie 2 kampania scenariuszy 1–3 (ten sam plik i ta sama wersja) jest powtarzana na Kotlin Multiplatform…”. Rozdz. 4, REL-0.1: „…Scenariusz SC-01 (plik wskazany w rozdz. 11).” Jeśli „pierwsza kampania” to co innego niż scenariusze 1–3, autor podaje jej nazwę z tego pliku. |
| W3-05 | do wiadomości | Odstępstwo od V-05 działa tylko wtedy, gdy rekord bramki 1 rzeczywiście zawiera oba zapisy: wariant (H1–H4) oraz typ i wersję systemu telefonu operatora. Plan nie mówi, że bez nich podpis jest niepełny, ani że rekord wydania ma przytaczać zapis o telefonie (bez tego „druga platforma” w rozdz. 2 nie ma znaczenia). Zmiana planu nie jest potrzebna, jeśli operator poda oba zapisy przy podpisie. | Bez zmiany planu: przy podpisie sprawdzić, że rekord bramki 1 ma oba zapisy. Opcjonalnie, przy ponownym otwarciu planu, rozdz. 12, ostatni akapit: „…Oba zapisy trafiają do rekordu bramki 1; bez nich bramka 1 nie jest zamknięta. Rekord każdego wydania przytacza zapis o telefonie.” |
| W3-06 | do wiadomości | Warunek (b) w rozdz. 11 odsyła do innego repozytorium (`m1981/iso-29110-5-1`, `interpretations/harness/scenariusze.md`, commit `03b1767`). Nie sprawdzałem, czy plik i commit istnieją (poza zakresem). W wariancie H1 plan staje się publiczny razem z nazwą konta i repozytorium procesu (por. V-11); jeśli tamto repozytorium jest prywatne, czytelnik z zewnątrz nie sprawdzi warunku (b). | Bez zmiany planu. Przed podpisem operator albo autor potwierdza, że `03b1767` istnieje w tamtym repozytorium i zawiera scenariusze 1–3. |
| W3-07 | do wiadomości | Rozdz. 11: decyzja o REL-0.3 jest odłożona („rozstrzyga operator w chwili przejścia”). Warunek (a) spełnia się w chwili wydania REL-0.2, czyli zanim REL-0.3 się zacznie, więc ta decyzja zapadnie zawsze zaraz po REL-0.2. Od niej zależy ZAK-04, a z nią to, co R-02 i R-03 obiecują użytkownikom iPhone'ów. Podpis w bramce 1 (rozdz. 12, punkt 3) przyjmuje odłożenie, nie wybór. | Bez zmiany, jeśli operator chce zdecydować później. Jeśli chce zdecydować teraz, jedno z dwojga: „REL-0.3 jest wtedy kończone równolegle z etapem 2.” albo „REL-0.3 jest wtedy wstrzymane; operator wznawia je osobną decyzją.” |
| W3-08 | do wiadomości | Po V-13 R-03 mówi, że praca bez sieci jest w CI sprawdzana tylko na PLT-A. Kryterium 4 wymaga dla każdego wydania testów głównych ścieżek „na obu platformach”, a każda funkcja z zakresu ma mieć co najmniej jedną ścieżkę. Dla REL-0.3 (ZAK-04) ścieżka pracy bez sieci na PLT-B nie będzie więc w CI; jeśli operator ma Androida, nie będzie jej nigdzie (rozdz. 2). | Opcjonalnie, zdanie pod listą w rozdz. 5: „Dla ZAK-04 ścieżka pracy bez sieci jest w CI tylko na PLT-A; na PLT-B zastępuje ją przypadek ręczny (rozdz. 6), o ile jest telefon z tą platformą (rozdz. 2).” Można też rozstrzygnąć to w bramce 2 dla ZAK-04, bez zmiany planu. |
| W3-09 | do wiadomości | Kryterium 3 mówi po poprawce „CI złożyło… bez przekształcania”. Rozdz. 10 („paczka plików strony zbudowana przez CI”) i rozdz. 8 („Budowanie paczki”) mają stare słowo, które V-03 wskazała jako niejasne. | Rozdz. 10: „…paczka plików strony złożona przez CI…”. Rozdz. 8: „Składanie paczki, testy na obu platformach i adres podglądu należą do ZAK-N1…”. |
| W3-10 | do wiadomości | Wiersze „Stan” i „Następny krok” są częścią treści objętej skrótem. Po tym przeglądzie będą nieaktualne („czeka na sprawdzenie zmian”), ale ich poprawienie zmieni skrót `f3a0e434…` i unieważni to sprawdzenie. | Bez zmiany przed bramką 1. Stan po sprawdzeniu wynika z tego zapisu przeglądu i z rekordu bramki 1, nie z nagłówka planu. |
