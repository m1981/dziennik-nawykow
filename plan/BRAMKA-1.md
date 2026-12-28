# Rekord bramki 1 — zatwierdzenie planu

| Pole | Wartość |
|---|---|
| Obiekt | PLAN (`plan/PLAN.md`) |
| Skrót SHA-256 treści | `f3a0e434f1239890f3b09656760d5a95dcf68f862d80d483b75b60d2ac1410ad` |
| Commit z tą treścią | `3b2e3dc` (gałąź `plan/wstepny`) |
| Przeglądy tej treści | nr 2: ZWERYFIKOWANY (treść `42eef44e…`), nr 3: ZMIANY ZGODNE (treść `f3a0e434…`) — `plan/przeglady/` |
| Przejście | zweryfikowany → zatwierdzony |
| Kto | operator (Michał) |
| Data zamknięcia bramki | 2026-11-28 15:07 |
| Wariant dostarczenia (plan, rozdz. 10 i 12) | **H1** — strona z repozytorium, repozytorium publiczne |
| Telefon operatora (plan, rozdz. 2 i 12) | **iPhone 14 Pro, iOS 27.2.1** → sprawdzana na prawdziwym urządzeniu jest PLT-B (Safari na iPhonie); PLT-A (Chrome na Androidzie) tylko w CI |

## Słowa operatora (dosłownie)

Pełne wiadomości i pytania są w rejestrze pytań repozytorium procesu (`m1981/iso-29110-5-1`, `interpretations/rejestry/pytania.md`: PYT-049, PYT-051, PYT-057).

| Kiedy | Pytanie oficera | Odpowiedź operatora |
|---|---|---|
| 2026-11-28 14:37 | PYT-049: „Czy zatwierdzasz plan o skrócie `f3a0e434`? Przy podpisie podaj wariant dostarczenia (H1–H4) oraz typ i wersję systemu swojego telefonu.” | „49 zatwierdzam” |
| 2026-11-28 14:47 | PYT-051: wariant dostarczenia i telefon | „51 H1” |
| 2026-11-28 15:07 | PYT-057: telefon | „57: Iphon 14 pro Ios: 27.2.1” |

## Odstępstwa od modelu (zapisane jako obserwacje procesu)

1. **Brak podpisanego tagu (założenie Z4).** Szkieletu, klucza i ochrony gałęzi jeszcze nie ma. Forma tymczasowa przyjęta przez operatora (PYT-046). Podpisany tag na commicie `3b2e3dc` operator dopisuje, gdy powstanie szkielet v0.
2. **Skrót nie padł w odpowiedzi operatora.** Forma tymczasowa przewidywała „zatwierdzam plan” z ośmioma znakami skrótu. Powiązanie podpisu z treścią wynika z pytania PYT-049, które nazywa skrót. To odczytanie oficera; jeśli jest błędne, operator cofa bramkę.
3. **Rekord napisał autor planu (oficer), nie mechanizm.**

## Co nie weszło do zatwierdzonej treści

Uwagi z przeglądu nr 3 (W3-01–W3-10) i doprecyzowanie „kampanie 1–3” czekają na ponowne otwarcie planu po bramce 2a. Lista: repozytorium procesu, `interpretations/rejestry/obserwacje-procesu.md`.

Nagłówek planu (wiersze „Stan” i „Następny krok”) jest objęty skrótem i pozostaje w brzmieniu sprzed bramki. Stan planu wynika z tego rekordu: **zatwierdzony**.

## Do zrobienia przez operatora (wynika z wariantu H1)

Przed upublicznieniem repozytorium: przegląd autorów i stopek commitów (`git log --format='%an <%ae>%n%b'`) oraz decyzja o licencji (plan, rozdz. 10). Upublicznienie jest nieodwracalne. Termin: przy szkielecie v0, przed pierwszym adresem podglądu.

## Uzupełnienie 2026-12-28: licencja

Operator: „D27 A”. Pytanie brzmiało: licencja dziennika; A: wszystkie prawa zastrzeżone, B: MIT. Skutek: plik `LICENSE`. Decyzja zapadła po pierwszym adresie podglądu (2026-12-26), a nie przed nim, jak wymagał ten rekord; agent przeoczył ten warunek.
