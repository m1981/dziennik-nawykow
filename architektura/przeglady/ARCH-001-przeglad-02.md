# Przegląd nr 2 — ARCH-001 (sprawdzenie zmian po przeglądzie nr 1)

- Plik: `architektura/ARCH-001.md`. Data: 2026-12-26. Commit: `cbd6675` (potwierdzony). Zakres: tylko różnica `eacc6bf..cbd6675` i zgodność z brzmieniami z przeglądu nr 1.
- Czytano: tę różnicę, bieżący plik, przegląd nr 1 (bez zmian), `testy/silniki/zalozenia.spec.js`. Skróty wymagań i planu są takie same jak w przeglądzie nr 1.
- **Werdykt pliku: `zweryfikowane`.** Uwag „blokuje” nie ma. Kolejka K-1–K-7 nie wstrzymuje pliku; o K-1 operator powinien wiedzieć przy podpisie, a K-7 to warunek z samego planu.

| Plik | SHA-256 | Wynik |
|---|---|---|
| `architektura/ARCH-001.md` | `d2f4c1546977b5228779aba5cf218388244b365e926b2388fe06f8cd7c2a4a30` | zgodny; **zweryfikowane** |

## Odpowiedzi na pytania zlecenia

1. **Czy U-01 jest usunięta: tak.** Napis pojawia się dopiero po pobraniu plików z tej samej paczki, więc nowe znaki nie stoją już przy starym kodzie z pamięci przeglądarki. Odstępstwo jest zasadne: moje brzmienie nie było próbowane, a P-14 pokazała, że zawodzi. Granice nowego rozwiązania: K-2–K-4.
2. **Czy jest nowa sprzeczność: jedna mała, z REQ-008 (K-1).** Z planem nie znaleziono.
3. **Czy interfejs `przebieg` wystarcza do reguł 1–3 i 7: tak.** Cztery miejsca wymagają dopowiedzenia (K-5), bez zmiany budowy.

## Zgodność z brzmieniami z przeglądu nr 1

| Uwaga | Wynik |
|---|---|
| U-02 | wprowadzona; brak wiadomości między kartami przyjęty: dane chroni świeży odczyt, a żadne wymaganie nie żąda odświeżania drugiej karty |
| U-03, W-01 | wprowadzone przez `przebieg`; ochrona danych jest teraz objęta progami 90% i 60% |
| U-04, U-05, U-06, U-07, U-09, U-10 | wprowadzone |
| U-08 | wprowadzona jako krok 0; jego wykonanie: K-7 |
| W-02 | reguła 7 zgodna z dosłownym brzmieniem REQ-006 |

## Kolejka (nie blokuje, bez żądania zmian teraz)

- **K-1 (do wiadomości operatora). Strona bywa bez napisu.** Gdy odświeżenie czeka na koniec pisania albo pobranie się nie uda, reguła 8 nie pokazuje niczego. REQ-008 zna tylko dwa stany: napis albo „wersja nieznana”, a „kandydat — nie wydanie” ma być stały. Skutek jest bezpieczny, bo bez napisu nie da się podpisać bramki 4. Propozycja: „Do czasu odświeżenia strona pokazuje sam napis „kandydat — nie wydanie”, jeśli plik wersji tak mówi.” Brak znaków w tym czasie operator przyjmuje albo doprecyzowuje w REQ-008.
- **K-2 (do poprawy). Reguła 8 nie opisuje przypadków brzegowych.** Szkic z P-15 przy pierwszym otwarciu zapamiętuje paczkę bez sprawdzenia plików, a odpowiedź 404 uznaje za udane pobranie. Propozycja: „Brak zapamiętanej paczki znaczy to samo co inna paczka. Pobranie jest udane, gdy każda odpowiedź ma kod 200. `pliki` zawiera też adres samej strony (`./`). Gdy paczki nie da się zapamiętać, strona się nie odświeża, żeby nie robić tego w kółko.” Brakuje też nazwy miejsca `…/paczka` w interfejsie: `nazwaMiejsca` daje tylko miejsce listy.
- **K-3 (do poprawy). Odświeżenie może się nie uruchomić wtedy, gdy jest najbardziej potrzebne.** Jeśli leży w `start.js`, który importuje inne moduły, to przy plikach z dwóch wersji błąd importu zatrzyma także odświeżenie (rozdz. 8, ostatni punkt). Kod, na którym stoi teraz kryterium 5, jest też poza progami. Propozycja: „Odświeżenie jest w osobnym pliku bez importów, wczytywanym niezależnie od `start.js`.” Test starej paczki powinien objąć wersję, w której zmieniła się nazwa importowanej funkcji.
- **K-4 (do poprawy). Zgodność napisu z kodem jest założona, nie sprawdzona.** Pobranie z pominięciem pamięci przeglądarki nie musi ominąć pamięci pośredniej usługi stron; serwer testowy jej raczej nie ma. Propozycja: plik wersji podaje skrót każdego pliku, a strona zapamiętuje paczkę dopiero, gdy pobrane pliki mają te skróty. Stara strona czyta nowszy plik wersji, więc jego format warto ustalić przed REL-0.1.
- **K-5 (do poprawy). Dopowiedzenia do `przebieg` i `ekran`:** przy `nieczytelne` nie ma „ostatniego zapisanego stanu”, więc `lista` powinna być pusta (`null`); tekst z pola dodawania zostaje do udanego odczytu (REQ-007); dla nieistniejącego `id` podać `stan` (np. `odczytane`); powrót do strony i „Anuluj” wywołują `otworz()`. Reguła 2 wstrzymuje odświeżenie listy tylko przy zmianie nazwy, a `trwaPisanie()` obejmuje też niepuste pole dodawania, więc tych dwóch stanów nie da się rozróżnić.
- **K-6 (do poprawy). Dowody mówią więcej niż testy.**
  - P-1: test łączy się z portem 9, który `fetch` odrzuca także bez zakazu (sprawdzone w Node.js), więc nie dowodzi działania zakazu obcych źródeł.
  - P-5 (liczba ikon), P-10 i P-14 (stary kod w WebKit): wynik jest tylko wypisywany, bez asercji. Wynik „28 z 28” go nie potwierdza.
  - Reguła 2 pisze „Safari”, a próba dotyczy WebKit w CI. P-15 to pierwsze otwarcie i dwie podmiany, nie trzy publikacje.
  - Rozdz. 9 nie podaje identyfikatora przebiegu CI.
- **K-7 (warunek bramki 2a z planu, rozdz. 8).** Krok 0 musi być wykonany przed podpisem, razem z otwarciem strony na iPhonie. Reguła 8 nie działała jeszcze w Safari ani na stronach GitHuba; najwcześniej sprawdzi ją krok 1: dwie publikacje w odstępie krótszym niż 10 minut.

## Czego nie dało się potwierdzić

- Przebiegu CI (28 z 28) i wypisanych wyników P-5, P-10 i P-14: znane tylko z treści zlecenia i rozdz. 9. Testów nie uruchamiano.
- Pliku `testy/silniki/serwer.js` nie czytano (poza zleceniem), a od niego zależą nagłówki pamięci podręcznej w P-14 i P-15.
- Zachowania pamięci pośredniej stron GitHuba (K-4) i jej czasu ważności.
