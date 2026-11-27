# Plan i hipoteza MVP: dziennik nawyków

| Pole | Wartość |
|---|---|
| Obiekt | PLAN (model stanu harnessu 0.7.1) |
| Stan | **wstępny** — nie był weryfikowany ani zatwierdzony |
| Autor | agent (oficer), 2026-11-26 |
| Następny krok | weryfikacja przez niezależnego agenta, potem bramka 1 (podpis operatora) |

Aplikacja próbna: służy do sprawdzenia procesu wytwarzania (harnessu) na prawdziwym, małym produkcie. Nie trafia do sklepów. Operator nie ma konta Apple Developer, więc wydanie kończy się dowodami z CI, a nie instalacją na iPhonie (rozdz. 9). Liczby i progi w tym planie to propozycje autora — stają się obowiązujące dopiero po podpisie w bramce 1. Identyfikatory są tymczasowe (schemat czeka na decyzję).

## 1. Cele i miary sukcesu

| ID | Cel (hipoteza) | Miara sukcesu |
|---|---|---|
| CEL-01 | Osoba, która chce wyrobić nawyk, wraca do aplikacji codziennie, bo odhaczenie dnia zajmuje kilka sekund, a widoczna seria zachęca, żeby jej nie przerwać. | W 14-dniowej próbie operator i co najmniej 2 inne osoby używają aplikacji; co najmniej 2 z 3 osób odhaczają nawyk w co najmniej 10 z 14 dni. |

Ocena tej miary (bramka 6) jest w modelu odroczona; miara jest tu po to, żeby funkcje miały do czego się odnosić.

## 2. Funkcje

| ID | Typ | Funkcja (co użytkownik może zrobić) | Cel |
|---|---|---|---|
| ZAK-01 | funkcja | Prowadzić listę nawyków: dodać nawyk, zmienić jego nazwę, usunąć go. Lista zostaje po zamknięciu aplikacji. | CEL-01 |
| ZAK-02 | funkcja | Odhaczyć nawyk jako wykonany dzisiaj i cofnąć odhaczenie. | CEL-01 |
| ZAK-03 | funkcja | Zobaczyć bieżącą serię dni i ostatnie 30 dni każdego nawyku. | CEL-01 |
| ZAK-04 | funkcja | Dostać codzienne przypomnienie o wybranej godzinie. | CEL-01 |
| ZAK-N1 | narzędzia | Szkielet harnessu v0: konwencje plików, kontrole w CI, scenariusze jako testy reguł. | — |

## 3. Wydania

| ID | Zakres (lista funkcji) | Po co w tej kolejności |
|---|---|---|
| REL-0.1 | ZAK-01 | Najmniejsza rzecz, która przechodzi całą ścieżkę: dane zapisane lokalnie, dwa systemy, wszystkie bramki. Scenariusz SC-01. |
| REL-0.2 | ZAK-02, ZAK-03 | Pierwsza wersja, której da się używać. Drugi przyrost po wydaniu. |
| REL-0.3 | ZAK-04 | Element zależny od systemu (powiadomienia) i testy ręczne na iOS. |

## 4. Kryteria wydania (dla każdego wydania)

1. Każde wymaganie funkcji z zakresu wydania jest przetestowane (stan wyliczany przez mechanizm).
2. Nie ma problemu w stanie „zgłoszony” ani niezamkniętego problemu, który blokuje wydanie.
3. CI zbudowało z commitu kandydata dwa artefakty i zapisało ich skróty w raporcie gotowości: pakiet APK dla Androida i aplikację dla symulatora iOS.
4. CI uruchomiło na emulatorze Androida i na symulatorze iOS zapisane przejście głównych ścieżek i dołączyło nagrania obu przebiegów; operator obejrzał oba nagrania w bramce 4.
5. Dane użytkownika są na miejscu po zamknięciu i ponownym uruchomieniu aplikacji oraz po aktualizacji z poprzedniego wydania (sprawdzane testem automatycznym na obu systemach).

Dodatkowo, bez wpływu na kryteria: operator może zainstalować APK na własnym telefonie z Androidem.

## 5. Progi jakości (kod wspólny)

| Miara | Próg | Narzędzie pomiaru | Uwaga |
|---|---|---|---|
| Pokrycie linii kodu wspólnego testami | co najmniej 80% | Kover, na testach uruchamianych na JVM | próg domyślny dla każdego modułu kodu wspólnego |
| Testy mutacyjne | nieustalony w REL-0.1 | do wyboru | patrz ryzyko R-02; próg do ustalenia przed REL-0.2 przez ponowne otwarcie planu |
| Kod specyficzny dla iOS | bez progu | przypadki sprawdzane przez operatora w bramce 4 na nagraniu z symulatora | zgodnie z decyzją o progach dla kodu iOS; forma „na nagraniu” wynika z rozdz. 9 |

Progi dla poszczególnych modułów zostaną dopisane po zatwierdzeniu architektury (bramka 2a), przez ponowne otwarcie planu; do tego czasu obowiązuje próg domyślny.

## 6. Lista „nie robimy”

- konta, logowanie, dane osobowe na serwerze;
- synchronizacja między urządzeniami i kopia w chmurze;
- publikacja w App Store i Google Play;
- statystyki, wykresy i podsumowania poza serią i ostatnimi 30 dniami;
- udostępnianie, znajomi, rankingi;
- widżety, zegarek, tablet;
- więcej niż jedno przypomnienie na nawyk; nawyki inne niż codzienne;
- import i eksport danych;
- płatności i reklamy;
- języki inne niż polski.

## 7. Budżet wydania (wskaźnik, nie blokada)

| Wydanie | Wymagań | Dni kalendarzowych | Koszt agentów |
|---|---|---|---|
| REL-0.1 | do 6 | do 7 od zatwierdzenia architektury | nieustalony — brak danych; zmierzyć w REL-0.1 |
| REL-0.2 | do 10 | do 7 | do ustalenia po REL-0.1 |
| REL-0.3 | do 6 | do 7 | do ustalenia po REL-0.1 |

Praca nad narzędziami (ZAK-N1) jest liczona osobno i nie wchodzi do postępu produktu.

## 8. Założenia i ryzyka

Założenia: jedna osoba zatwierdzająca (operator) i agenci AI jako wykonawcy; wspólna logika w Kotlin Multiplatform; interfejs — do rozstrzygnięcia w architekturze.

| ID | Ryzyko | Skutek | Co z nim robimy |
|---|---|---|---|
| R-01 | Operator nie ma konta Apple Developer. Budowanie dla iOS wymaga runnera z macOS; w prywatnym repozytorium darmowy przydział to rząd 200 minut macOS miesięcznie. | Aplikacji nie da się zainstalować na iPhonie; częste budowanie dla iOS wyczerpie przydział. | Forma dostarczenia z rozdz. 9; zadanie iOS w CI tylko dla kandydata wydania i raz dziennie. |
| R-02 | Nie ma potwierdzonego narzędzia do testów mutacyjnych dla kodu Kotlin Multiplatform (znane narzędzie dla JVM ma płatną wtyczkę do Kotlina). | Próg mutacji może być niemierzalny. | REL-0.1 bez progu mutacji; decyzja przed REL-0.2. |
| R-03 | Wybór sposobu budowy interfejsu (wspólny czy osobny dla każdego systemu) wpływa na to, ile kodu podlega progom, a ile testom ręcznym. | Zmiana po REL-0.1 byłaby kosztowna. | Rozstrzygnąć w architekturze (bramka 2a). |
| R-04 | Uwaga operatora jest wąskim gardłem; każda funkcja to kilka podpisów. | Praca stoi w kolejce do decyzji. | Bramka 2 per funkcja; liczyć czas oczekiwania na decyzję w REL-0.1. |
| R-05 | Szkielet harnessu rośnie kosztem produktu. | Brak postępu aplikacji. | Osobny element zakresu (ZAK-N1), osobny wskaźnik. |

## 9. Forma dostarczenia

Propozycja autora; wybór należy do operatora i zapada razem z podpisem w bramce 1.

| Wariant | Co jest dostarczeniem | Co sprawdza operator | Co tracimy | Koszt |
|---|---|---|---|---|
| **W1 — dowody z CI (rekomendowany, przyjęty w rozdz. 4)** | APK dla Androida i aplikacja dla symulatora iOS zbudowane przez CI, ze skrótami w rekordzie wydania | nagrania głównych ścieżek z emulatora i symulatora; opcjonalnie APK na własnym telefonie | odczucie aplikacji w ręku na iPhonie; testy na prawdziwym urządzeniu iOS | minuty macOS w CI |
| W2 — tylko Android, iOS później | APK dla Androida | APK na telefonie albo nagranie z emulatora | wczesne wykrycie różnic między systemami; ryzyko iOS odkryte późno | brak |
| W3 — druga platforma zastępcza: komputer | APK i aplikacja na komputer zbudowana z tego samego kodu wspólnego | aplikacja na własnym komputerze i APK | cały łańcuch narzędzi iOS | brak |
| W4 — pełne iOS | dystrybucja testowa na iPhone'a | aplikacja na obu telefonach | nic | konto Apple Developer (opłata roczna) i dostęp do macOS |

Dlaczego W1: celem próby jest sprawdzenie procesu, a W1 zachowuje to, co proces ma pokazać — dwa systemy z jednego kodu, łańcuch commit → artefakt → rekord wydania i decyzję operatora opartą na dowodzie — bez konta Apple. Jeśli przydział minut macOS okaże się za mały, plan przechodzi na W2 przez ponowne otwarcie.

Skutek dla procesu: w bramce 4 „ręczne przejście głównych ścieżek” oznacza w W1 obejrzenie nagrań z CI; wymaga to doprecyzowania jednego warunku w modelu stanu harnessu.

