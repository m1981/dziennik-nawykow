# Rekord bramki 2a — zatwierdzenie architektury funkcji ZAK-01

| Pole | Wartość |
|---|---|
| Obiekt | ARCH-001 (`architektura/ARCH-001.md`) |
| Skrót SHA-256 treści | `fceacb6aa1c86c09f7aa2a0471ae3520e0df33214c22f90d7a2803204f0a387c` |
| Commit z tą treścią | `81b1b43` (gałąź `zak-01/architektura`) |
| Przegląd tej treści | nr 4: zweryfikowane — `architektura/przeglady/ARCH-001-i-REQ-008-przeglad-04.md` |
| Przejście | zweryfikowana → zatwierdzona |
| Kto | operator (Michał) |
| Data | 2026-12-27 |

## Słowa operatora (dosłownie)

| Kiedy | Pytanie agenta | Odpowiedź operatora |
|---|---|---|
| 2026-12-27, między 16:02 a 18:15 | „Czy zatwierdzasz projekt techniczny ARCH-001 o skrócie fceacb6a (plik dziennik-ARCH-001.md)?” | „zatwierdzam” |

Skrót stoi w pytaniu, a nie w odpowiedzi, tak jak przy bramce 1.

## Warunek z planu (rozdz. 8): działa przed zatwierdzeniem

| Co | Dowód |
|---|---|
| Składanie paczki i testy na obu platformach | CI „paczka”, przebieg 52021242092 na `86285a2` |
| Publikacja pod adresem podglądu, zgodna bajt w bajt | przebieg 52021397456: „ZGODNE po 630 s”, paczka `f144b8b6` |
| Pusta strona otwarta na iPhonie | „d20 strona wypisuje to co piszesz kontynuuj” (2026-12-26 23:27) |
| Napis z wersją na iPhonie | „d21 zgadza się” (2026-12-27 16:02) na pytanie o „wersja 86285a2, paczka f144b8b6, kandydat — nie wydanie” |

## Co operator przyjął razem z podpisem

Wypisane przed podpisem: adres `m1981.github.io/dziennik-nawykow/app/`; dane tylko w przeglądarce telefonu; stały numer nawyku; do 10 minut po publikacji ktoś może zobaczyć starą wersję albo stronę, która się nie uruchomi.

## Odstępstwa od modelu

1. Brak podpisanego tagu (Z4), jak przy bramkach 1 i 2.
2. Rekord napisał autor architektury, nie mechanizm. `harness/stan.py` nie zna jeszcze tego rekordu.

## Kolejka (nie weszło do zatwierdzonej treści)

W-5 (mieszanka wersji powstaje też po wejściu z odsyłacza) i W-6 (reguła 8 sprawdzona już na stronach GitHuba i na iPhonie, treść o tym nie mówi) z przeglądu nr 4.

## Próba przyrostu „dodawanie i trwałość” na telefonie

Operator, 2026-12-28, iPhone 14 Pro: „d31 ok”. Pytanie opisywało pięć kroków: zwykła karta Safari, wersja bc54769 i paczka 9d19797b na dole strony, sześć nawyków zatwierdzonych klawiszem klawiatury, odmowa powtórzonej nazwy, siódmy nawyk i zamknięcie Safari, po ponownym otwarciu siedem nawyków.
