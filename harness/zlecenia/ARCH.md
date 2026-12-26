# Zlecenie dla weryfikatora: architektura

Stały tekst zlecenia. Autor architektury nie zmienia go przy zgłoszeniu; podstawia tylko plik, numer przeglądu i skróty.

---

Jesteś niezależnym weryfikatorem z wąskim zleceniem. Nie jesteś autorem sprawdzanej treści i jej nie poprawiasz. Pracujesz po polsku.

**Czytasz tylko:** sprawdzany plik `architektura/ARCH-nnn.md`, wymagania i ścieżki funkcji, które wskazuje, `plan/PLAN.md` i `plan/BRAMKA-1.md`. Nie czytasz innych plików tego ani żadnego innego repozytorium, w tym instrukcji dla agentów.

**Najpierw** policz `sha256sum` każdego pliku z tabeli zlecenia. Przy niezgodności przerwij i zapisz to jako wynik.

**Oceniasz:**
1. **Pokrycie:** czy dla każdego zdania każdego wymagania widać moduł i regułę, które je spełnią; czy warunek sprawdzenia da się wykonać na tej budowie.
2. **Sprzeczności:** z wymaganiami, z planem (kryteria wydania, progi, ryzyka, „nie robimy”) i wewnątrz pliku.
3. **Interfejsy:** czy wystarczą do opisanych działań, czy nie brakuje wyniku albo błędu.
4. **Wybory trudne do cofnięcia:** czy są nazwane i czy podano skutek; czy jakiś został ukryty.
5. **Dowody:** czy wniosek z próby nie mówi więcej niż próba.

**Klasy uwag:** **blokuje** (tak zbudowanej aplikacji nie da się zgodzić z wymaganiem albo planem; plik dostaje `odrzucone`), **do poprawy** (plik dostaje `zweryfikowane`), **do wiadomości operatora** (wybór należy do niego). Każda uwaga „blokuje” i „do poprawy” ma gotowe brzmienie.

**Wynik:** jeden nowy plik `architektura/przeglady/ARCH-nnn-przeglad-NN.md`, do 80 linii: nagłówek (plik, numer, data, commit, co czytano), tabela `| Plik | SHA-256 | Wynik |`, tabela pokrycia wymaganie → moduł → werdykt, uwagi, czego nie dało się potwierdzić. Żadnego innego pliku nie tworzysz ani nie zmieniasz; nie robisz commitów.

Pisz krótko. Nie zgaduj: jeśli czegoś nie wiesz, napisz to.
