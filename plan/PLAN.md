# Plan i hipoteza MVP: dziennik nawyków

| Pole | Wartość |
|---|---|
| Obiekt | PLAN (model stanu harnessu 0.8) |
| Stan | **wstępny** — treść po uwagach z przeglądu nr 2 (`przeglady/PLAN-przeglad-02.md`); czeka na sprawdzenie zmian i bramkę 1 |
| Autor | agent (oficer), 2026-11-28 |
| Poprzednie wersje | Kotlin, iOS i Android (przegląd nr 1); web przed poprawkami (przegląd nr 2, skrót 42eef44e…) |
| Następny krok | sprawdzenie zmian przez niezależnego agenta, potem bramka 1 (podpis operatora) |

Aplikacja próbna: służy do sprawdzenia procesu wytwarzania (harnessu) na prawdziwym, małym produkcie. **Etap 1 (ten plan): aplikacja w przeglądarce**, żeby proces sprawdzać bez ciężkiego łańcucha narzędzi. **Etap 2: ta sama próba na Kotlinie dla iOS i Androida** (rozdz. 11). Liczby i progi to propozycje autora — obowiązują dopiero po podpisie w bramce 1. Identyfikatory są tymczasowe (schemat czeka na decyzję).

## 1. Cele i miary sukcesu

| ID | Cel (hipoteza) | Miara sukcesu |
|---|---|---|
| CEL-01 | Osoba, która chce wyrobić nawyk, wraca do aplikacji codziennie, bo odhaczenie dnia zajmuje kilka sekund, a widoczna seria zachęca, żeby jej nie przerwać. | W 14-dniowej próbie operator i co najmniej 2 inne osoby używają aplikacji na własnych telefonach pod adresem wydania REL-0.2 albo nowszego; co najmniej dwie trzecie uczestników odhacza nawyk w co najmniej 10 z 14 dni. Dane zostają na telefonach, więc każda osoba podaje liczbę odhaczonych dni odczytaną z widoku ostatnich 30 dni (ZAK-03). |

Ocena tej miary (bramka 6) jest w modelu odroczona; miara jest tu po to, żeby funkcje miały do czego się odnosić.

## 2. Platformy docelowe

| ID | Platforma | W CI | U operatora |
|---|---|---|---|
| PLT-A | przeglądarka Chrome na telefonie z Androidem | silnik Chromium, układ ekranu telefonu | własny telefon, jeśli ma Androida |
| PLT-B | przeglądarka Safari na iPhonie | silnik WebKit, układ ekranu telefonu | własny telefon, jeśli ma iPhone'a |

Silniki w CI przybliżają przeglądarki na telefonach, ale nimi nie są; dlatego bramka 4 obejmuje sprawdzenie na prawdziwym telefonie operatora.

Telefon operatora (iPhone albo Android, wersja systemu): operator podaje go przy podpisie w bramce 1, a zapis trafia do rekordu bramki, nie do treści planu. Druga platforma jest sprawdzana tylko w CI. Rekord wydania oznacza ją jako „niesprawdzoną na prawdziwym urządzeniu”, chyba że uczestnik próby z takim telefonem przejdzie główne ścieżki i przypadki ZAK-04 i poda wynik. Wspierane wersje systemów to wersje na telefonach uczestników próby, zapisane w raporcie.

## 3. Funkcje

| ID | Typ | Funkcja (co użytkownik może zrobić) | Cel |
|---|---|---|---|
| ZAK-01 | funkcja | Prowadzić listę nawyków: dodać nawyk, zmienić jego nazwę, usunąć go. Lista zostaje po zamknięciu przeglądarki. | CEL-01 |
| ZAK-02 | funkcja | Odhaczyć nawyk jako wykonany dzisiaj i cofnąć odhaczenie. | CEL-01 |
| ZAK-03 | funkcja | Zobaczyć bieżącą serię dni i ostatnie 30 dni każdego nawyku. | CEL-01 |
| ZAK-04 | funkcja | Dodać aplikację do ekranu głównego telefonu i używać wszystkich funkcji ZAK-01–03 bez połączenia z siecią, po pierwszym otwarciu z siecią. | CEL-01 |
| ZAK-N1 | narzędzia | Szkielet harnessu v0: konwencje plików, kontrole w CI, scenariusze jako testy reguł. | — |

## 4. Wydania

| ID | Zakres (lista funkcji) | Po co w tej kolejności |
|---|---|---|
| REL-0.1 | ZAK-01 | Najmniejsza rzecz, która przechodzi bramki 1–5: dane zapisane w przeglądarce, dwie platformy. Nie obejmuje aktualizacji z poprzedniego wydania. Scenariusz SC-01. |
| REL-0.2 | ZAK-02, ZAK-03 | Pierwsza wersja, której da się używać. Drugi przyrost po wydaniu. Co dzieje się z historią odhaczeń usuwanego nawyku, rozstrzyga wymaganie ZAK-02; usuwanie z ZAK-01 jest wtedy testowane ponownie w REL-0.2. |
| REL-0.3 | ZAK-04 | Element, który na każdej platformie działa inaczej; sprawdzany przez operatora ręcznie na własnym telefonie. |

## 5. Kryteria wydania (dla każdego wydania)

1. Każde wymaganie funkcji z zakresu wydania jest przetestowane (stan wyliczany przez mechanizm).
2. Nie ma problemu w stanie „zgłoszony” ani niezamkniętego problemu, który blokuje wydanie.
3. CI złożyło z commitu kandydata jedną paczkę plików strony (pliki z repozytorium, bez przekształcania) i zapisało w raporcie gotowości jej skrót: SHA-256 listy „ścieżka i skrót pliku” wszystkich plików paczki. Plik wersji (commit, skrót, rodzaj: kandydat albo wydanie) leży obok paczki i nie wchodzi do skrótu. Ta sama paczka, bajt w bajt, trafia pod adres podglądu, a po bramce 5 pod adres wydania; odwołania w plikach są względne.
4. CI uruchomiło na tej paczce testy głównych ścieżek na obu platformach (PLT-A, PLT-B); raport gotowości zawiera wynik i identyfikator przebiegu.
5. Paczka kandydata jest dostępna pod adresem podglądu. Osobny krok CI po publikacji pobrał spod tego adresu wszystkie pliki paczki, policzył skrót od nowa i potwierdził zgodność z raportem gotowości (wynik i identyfikator przebiegu w raporcie). Strona pokazuje commit i skrót z pliku wersji; operator w bramce 4 porównał je z raportem (to wykrywa starą wersję na telefonie, nie zastępuje kontroli CI) i przeszedł ręcznie główne ścieżki na własnym telefonie.
6. Dane użytkownika są na miejscu po zamknięciu i ponownym otwarciu przeglądarki oraz, od REL-0.2, po przejściu z poprzedniego wydania na nowe (test automatyczny na obu platformach, na danych zapisanych przez poprzednie wydanie).

Główne ścieżki wydania to lista zatwierdzana przez operatora w bramce 2 razem z wymaganiami funkcji (co najmniej jedna ścieżka na funkcję z zakresu wydania).

## 6. Progi jakości

| Kod | Miara | Próg | Narzędzie pomiaru |
|---|---|---|---|
| logika (moduły bez dostępu do ekranu i pamięci przeglądarki) | pokrycie linii testami jednostkowymi | co najmniej 90% | Node.js (wersja zablokowana), wbudowane środowisko testów z pomiarem pokrycia (`--experimental-test-coverage`, próg `--test-coverage-lines=90`, zakres `--test-coverage-include`); funkcja ma status eksperymentalny, przy zmianie wersji Node.js sprawdzić wynik |
| logika | wynik testów mutacyjnych | co najmniej 60% zabitych mutantów | StrykerJS z wtyczką tap-runner, na tych samych testach; próg przerywający 60 |
| warstwa ekranu i zapisu danych | testy głównych ścieżek na obu platformach | wszystkie przechodzą | Playwright |
| zachowanie zależne od platformy (ZAK-04) | przypadki ręczne operatora w bramce 4 | wszystkie przechodzą na telefonie operatora | — |

Podział kodu na „logikę” i „warstwę ekranu i zapisu” ustala architektura (bramka 2a); progi dla nazwanych modułów zostaną dopisane przez jedno ponowne otwarcie planu po bramce 2a, o ile narzędzia pozwalają sprawdzać próg osobno dla modułu.

## 7. Lista „nie robimy”

- konta, logowanie, dane osobowe na serwerze; jakikolwiek własny serwer;
- synchronizacja między urządzeniami i kopia w chmurze;
- publikacja w App Store i Google Play;
- statystyki, wykresy i podsumowania poza serią i ostatnimi 30 dniami;
- udostępnianie, znajomi, rankingi;
- przypomnienia i powiadomienia;
- nawyki inne niż codzienne; odhaczanie dni wstecz;
- import i eksport danych;
- płatności i reklamy;
- języki inne niż polski;
- układ dla komputera i tabletu (aplikacja ma działać, ale nie jest dla nich projektowana);
- biblioteki i frameworki w kodzie aplikacji.

## 8. Budżet wydania (wskaźnik, nie blokada)

| Wydanie | Wymagań | Dni kalendarzowych | Koszt agentów |
|---|---|---|---|
| REL-0.1 | do 6 | do 4 od zatwierdzenia architektury (bramka 2a) | nieustalony — brak danych; zmierzyć w REL-0.1 |
| REL-0.2 | do 10 | do 4 od zatwierdzenia wymagań ostatniej funkcji z zakresu wydania (bramka 2) | do ustalenia po REL-0.1 |
| REL-0.3 | do 6 | do 4 od zatwierdzenia wymagań funkcji (bramka 2) | do ustalenia po REL-0.1 |

Czas oczekiwania na decyzje operatora jest liczony osobno (R-04). Przekroczenie wskaźnika jest zapisywane w raporcie gotowości i omawiane w bramce 4.

Praca nad narzędziami (ZAK-N1) jest liczona osobno i nie wchodzi do postępu produktu. Budowanie paczki, testy na obu platformach i adres podglądu należą do ZAK-N1 i mają działać na pustej stronie przed zatwierdzeniem architektury.

## 9. Założenia i ryzyka

Założenia:
- jedna osoba zatwierdzająca (operator) i agenci AI jako wykonawcy;
- kod aplikacji to HTML, CSS i JavaScript bez bibliotek, frameworków i kroku przekształcania kodu; zależności są wyłącznie narzędziowe (testy, pomiary), z zablokowanymi wersjami;
- dane użytkownika są tylko w pamięci przeglądarki na jego urządzeniu;
- artefakty każdego wydania są przechowywane trwale w repozytorium jako załączniki wydania, nie jako artefakty przebiegu CI (te wygasają najpóźniej po 90 dniach).

| ID | Ryzyko | Skutek | Co z nim robimy |
|---|---|---|---|
| R-01 | Adres podglądu wymaga miejsca, które udostępnia stronę. Strona z prywatnego repozytorium może wymagać płatnego planu; alternatywą jest repozytorium publiczne albo usługa zewnętrzna. | Bez adresu operator nie sprawdzi wydania na telefonie. | Wybór w rozdz. 10; rozstrzyga operator podpisem. |
| R-02 | Przeglądarka może usunąć dane strony. Safari: dane karty przeglądarki mogą zniknąć po 7 dniach używania Safari bez wejścia na stronę; aplikacja z ekranu głównego ma osobny licznik. Chrome: usuwanie tylko przy braku miejsca. | Utrata historii nawyków — najgorszy defekt w tej aplikacji. | Wymaganie o trwałości danych w ZAK-01 obejmuje prośbę o trwałą pamięć (`navigator.storage.persist`); ZAK-04 zmniejsza ryzyko na iPhonie. |
| R-03 | Dodanie do ekranu głównego i praca bez sieci działają inaczej na każdej platformie i nie dają się w pełni sprawdzić w CI; w CI praca bez sieci jest sprawdzana tylko na PLT-A. | ZAK-04 opiera się na sprawdzeniu ręcznym. | Przypadki ręczne operatora w bramce 4; REL-0.3 jako ostatnie. Na iPhonie aplikacja z ekranu głównego nie widzi danych zapisanych wcześniej w Safari. Wymaganie ZAK-04 rozstrzyga, co widzi taki użytkownik; bez importu i eksportu (rozdz. 7) zaczyna od pustej listy i jest o tym poinformowany. Uczestnik próby z iPhone'em zaczyna 14 dni dopiero po dodaniu aplikacji do ekranu głównego. |
| R-04 | Uwaga operatora jest wąskim gardłem; każda funkcja to kilka podpisów. | Praca stoi w kolejce do decyzji. | Bramka 2 per funkcja; liczyć czas oczekiwania na decyzję; ponowne otwarcia planu łączone w jedno, po bramce 2a. |
| R-05 | Szkielet harnessu rośnie kosztem produktu. | Brak postępu aplikacji. | Osobny element zakresu (ZAK-N1), osobny wskaźnik. |
| R-06 | Proces sprawdzony na łatwym stosie daje fałszywą pewność co do docelowego. | Kłopoty z Kotlinem, iOS i Androidem wyjdą dopiero w etapie 2. | Warunek przejścia do etapu 2 zapisany z góry (rozdz. 11); ryzyka mobilne zachowane w rejestrze. |
| R-07 | W wariantach H1 i H2 adres podglądu i adres wydania są podkatalogami jednej strony, czyli mają wspólną pamięć przeglądarki i wspólny zasięg service workera. | Kandydat uruchomiony na telefonie z danymi z wydania może je uszkodzić. | Wymaganie dla architektury (bramka 2a): dane i pamięć podręczna podglądu mają nazwy oddzielone od wydania, a service worker działa tylko we własnym katalogu. Do tego czasu operator otwiera kandydata w oknie prywatnym. |

## 10. Forma dostarczenia

Dostarczeniem jest paczka plików strony zbudowana przez CI, ze skrótem w rekordzie wydania, dostępna pod stałym adresem wydania. Kandydat jest dostępny pod adresem podglądu.

Strona otwarta pod adresem podglądu pokazuje stały napis „kandydat — nie wydanie” (na podstawie pliku wersji, nie treści paczki). Uczestnicy próby dostają wyłącznie adres wydania. Adres podglądu nie jest podawany poza raportem gotowości.

| Wariant | Gdzie jest adres | Co tracimy | Koszt |
|---|---|---|---|
| **H1 — strona z repozytorium, repozytorium publiczne (rekomendowany)** | usługa stron przy repozytorium | prywatność całego repozytorium: historii, planów, przeglądów, rekordów wydań i podpisów, logów CI oraz nazw, adresów e-mail i godzin commitów; nieodwracalne | brak; brak też limitu minut CI |
| H2 — strona z repozytorium, repozytorium prywatne | usługa stron przy repozytorium | nic poza tym, że pliki strony (czyli cały kod aplikacji) i tak są publiczne | płatny plan konta (strony z repozytorium prywatnego nie ma w planie darmowym) |
| H3 — usługa zewnętrzna | osobne konto u dostawcy hostingu stron | dodatkowa zależność i tajny klucz w CI | zwykle darmowy przydział |
| H4 — bez adresu | paczka do pobrania | sprawdzenie na telefonie w praktyce | brak |

Dlaczego H1: najmniej zależności i żadnych kluczy do obcej usługi; kod aplikacji jest jawny w każdym wariancie z adresem, bo to pliki strony. Różnica między wariantami dotyczy historii i zapisu procesu. Jeśli operator nie chce ich ujawniać, wybiera H2 albo H3.

Przed upublicznieniem operator przegląda autorów i stopki commitów (`git log --format='%an <%ae>%n%b'`) i decyduje o licencji.

## 11. Etap 2: powrót do Kotlina

Etap 2 zaczyna się, gdy zajdzie pierwsze z dwojga: (a) REL-0.2 przeszło bramkę 5 i istnieje rekord wydania; (b) przeszła kampania scenariuszy 1–3 opisana w repozytorium `m1981/iso-29110-5-1`, plik `interpretations/harness/scenariusze.md` w wersji z commitu `03b1767`. REL-0.3 jest wtedy kończone równolegle albo wstrzymane — rozstrzyga operator w chwili przejścia. Przed etapem 2 operator dostaje listę usterek procesu znalezionych w etapie 1 i decyduje, które muszą być usunięte przed startem.

W etapie 2 pierwsza kampania scenariuszy jest powtarzana na Kotlin Multiplatform dla iOS i Androida tym samym harnessem, na podstawie osobnego planu. Do tego czasu ryzyka mobilne (budowanie dla iOS i minuty macOS, dowody z symulatora, podpis pakietu Androida, narzędzia pokrycia i mutacji dla Kotlina) pozostają niesprawdzone.

Z etapu 1 nie przenoszą się: wskaźniki budżetu (inny czas budowania, płatne minuty macOS); progi pokrycia i mutacji (inne narzędzia dla Kotlina); forma dostarczenia i kryteria 3–5 (podpisany pakiet instalacyjny zamiast strony pod adresem); kryterium 6 (aktualizacja aplikacji i migracja danych zamiast odświeżenia strony); ryzyka R-01–R-03 i R-07 (dotyczą przeglądarki); dowody z CI (silniki przeglądarek na Linuksie zamiast symulatora i emulatora). Przenoszą się: przebieg bramek, obieg wymagań i testów, rekordy oraz pomiar obciążenia operatora.

## 12. Co operator rozstrzyga podpisem w bramce 1

1. Treść planu: cel, platformy, funkcje, wydania, kryteria, progi, listę „nie robimy”, budżet, założenia i ryzyka (rozdz. 9).
2. Wariant formy dostarczenia (rozdz. 10).
3. Warunek przejścia do etapu 2 (rozdz. 11).
4. Zasadę, że zamiana identyfikatorów po decyzji o ich schemacie jest zmianą mechaniczną z tabelą odwzorowania i nie wymaga ponownego podpisu.

Przy podpisie operator podaje też wybrany wariant (punkt 2) oraz typ i wersję systemu własnego telefonu (rozdz. 2). Oba zapisy trafiają do rekordu bramki 1.
