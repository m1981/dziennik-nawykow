# Przegląd nr 3 — ARCH-001 (sprawdzenie kolejki K-1–K-6)

- Plik: `architektura/ARCH-001.md`. Data: 2026-12-26. Commit: `aec164e` (potwierdzony). Zakres: różnica `cbd6675..aec164e`.
- Czytano: tę różnicę, bieżący plik, przegląd nr 2, `testy/silniki/zalozenia.spec.js`, `testy/silniki/serwer.js`, `narzedzia/paczka.mjs`. Skróty wymagań i planu bez zmian.
- **Werdykt pliku: `zweryfikowane`.** Uwag „blokuje” nie ma. N-1–N-3 nie wymagają zmiany pliku przed podpisem: treść pozwala je wykonać poprawnie w kroku 1.

| Plik | SHA-256 | Wynik |
|---|---|---|
| `architektura/ARCH-001.md` | `b2eec6d8b2160f2de3bebad2e828922f11907a5fdf57c95831dc3de825017db7` | zgodny; **zweryfikowane** |

## 1. Czy kolejka jest załatwiona

| Punkt | Wynik |
|---|---|
| K-1 | tak w regule 8; interfejs i szkic jeszcze tego nie oddają (N-1). Operator podpisem przyjmuje, że do odświeżenia nie widać znaków wersji i paczki, choć REQ-008 takiego stanu nie opisuje |
| K-2, K-3, K-4 | tak; skróty plików i `./` są w regule, w `paczka.mjs` i w próbach P-15–P-19 |
| K-5 | tak, wszystkie dopowiedzenia |
| K-6 | tak; P-1 ma działający obcy adres i kontrolę bez zakazu, P-5, P-10 i P-14 mają asercje, jest numer przebiegu |

## 2. Czy reguła 8, interfejsy i szkic mówią to samo

Co do zasady tak: pamięć paczki, skróty, kod 200, jedno odświeżenie, czekanie na pole, format `wersja.json`. Różnice, do kolejki na krok 1:

- **N-1 (do poprawy). W szkicu wynik przychodzi za późno.** Obietnica `window.wersjaStrony` rozstrzyga się dopiero po pobraniu plików i po zakończeniu pisania. Przez ten czas `start` nie ma treści pliku wersji, więc nie pokaże napisu „kandydat — nie wydanie”, którego żąda reguła 8. P-18 tego nie wykryje, bo sprawdza tylko brak znaków. Brzmienie do rozdz. 2: „Obietnica rozstrzyga się zaraz po pobraniu pliku wersji i porównaniu z pamięcią; pobieranie plików i odświeżenie trwają dalej w tle.”
- **N-2 (do poprawy). „Wersja nieznana” a `zgodna`.** Przy braku pliku `zgodna` nigdy nie jest prawdą, więc reguła 8 czytana dosłownie nie pokazałaby niczego, a REQ-008 żąda „wersja nieznana”. Szkic przy braku pliku albo samych `pliki` kończy się wyjątkiem; żadna próba tego nie obejmuje. Brzmienie do reguły 8: „Gdy `napisy` daje `{nieznana: true}`, strona od razu pokazuje „wersja nieznana”, niezależnie od `zgodna`, i się nie odświeża.”
- **N-3 (do poprawy, drobne).** Szkicu nie kopiować wprost: używa nazw `paczka` i `odswiezono` bez katalogu, a reguła 8 i A-2 żądają nazwy z katalogiem; bez niej podgląd uznałby pliki wydania za swoje. Odświeżenie powinno też czekać na zamknięcie pytania „Usuń”/„Anuluj”, a pole nie może dostawać fokusu samo, bo odświeżenie nigdy by nie nastąpiło. Testy REQ-006 liczą wywołania dopiero po odświeżeniu z pierwszego otwarcia.

## 3. Co blokuje podpis bramki 2a poza iPhone'em

W treści pliku: nic. Jest jedna rzecz do sprawdzenia przed podpisem, poza treścią: commit `aec164e` zmienia nie tylko ARCH, ale też `paczka.mjs` (nowy format `pliki`) i dwa testy, a oba podane przebiegi CI dotyczą wcześniejszych commitów. Plan (rozdz. 8) żąda działającego składania paczki i testów przed zatwierdzeniem, więc potrzebny jest zielony przebieg na `aec164e` lub późniejszym commicie.

**Nie potwierdzono:** obu przebiegów CI i zgodności opublikowanej strony (znane ze zlecenia; testów nie uruchamiano), zachowania reguły 8 na stronach GitHuba i w Safari (krok 1).
