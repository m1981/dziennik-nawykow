# Rekord bramki 2 — zatwierdzenie wymagań funkcji ZAK-01

| Pole | Wartość |
|---|---|
| Funkcja | ZAK-01 — lista nawyków |
| Przejście | wymagania: zweryfikowane → zatwierdzone (operator), potem → w baseline (mechanizm) |
| Kto | operator (Michał) |
| Data zamknięcia bramki | 2026-11-28 17:10 |
| Skrót zestawu | 018a924a… (pełny niżej) |
| Commit ze zweryfikowaną treścią | `ad08a8c`; zapis przeglądu nr 03 w commicie `aa9224a` (gałąź `zak-01/wymagania-b`) |
| Przeglądy | nr 01 (REQ-002 odrzucone), nr 02 (10 z 10 zweryfikowanych, wariant A), nr 03 (10 z 10 zweryfikowanych, wariant B) — `wymagania/ZAK-01/przeglady/` |
| Plan (obiekt powiązany) | zatwierdzony, rekord `plan/BRAMKA-1.md` |

## Zatwierdzona treść

Podpis obejmuje dokładnie te pliki; zmiana któregokolwiek jest błędem kontroli mechanicznej i wymaga ponownego otwarcia przez operatora.

| Plik | SHA-256 |
|---|---|
| `wymagania/ZAK-01/REQ-001.md` | `3ba86848a29a503a20f480e43ba51cdda48410c9996afb4ec80c23f2cd6e5e4d` |
| `wymagania/ZAK-01/REQ-002.md` | `e7b83084ce692608a820d22d8053b5f9e636011fe3b7f16b99fd63c5a08b4645` |
| `wymagania/ZAK-01/REQ-003.md` | `79243c343f26c10b97521829711a23c341adf817fab8fc01761f1d6f5d4ddecc` |
| `wymagania/ZAK-01/REQ-004.md` | `f6cb55f85a20d9f5a1b5c06a5d7709a044b55447e41c9582892431e05fd70f37` |
| `wymagania/ZAK-01/REQ-005.md` | `3ade20ea78f7294566b75a51243640f4f09082c6c71105aa51167440c7512cf5` |
| `wymagania/ZAK-01/REQ-006.md` | `2235ca19e86a293823443c999ab1acadbb255ec839aab89e4e6519b718a3dbb8` |
| `wymagania/ZAK-01/REQ-007.md` | `7d7fe040a2e7e8ba286954efcb4898bbb092b2f40ea049ab54f2b2a5980b9961` |
| `wymagania/ZAK-01/REQ-008.md` | `a764f0085950d25091d9dcc1bcd3501b37f45e059d97c84c3932106d1814779e` |
| `wymagania/ZAK-01/REQ-009.md` | `688647bc7c6f9a0b3e919f7ac6bb63227e3b43e550dd45c7a753bce16718d122` |
| `wymagania/ZAK-01/SCIEZKI.md` | `8ec7d05b3b0e1412db5c627a646af88e1df1d3b6352c1ada6b298d8cc4b204c8` |

Skrót zestawu (SHA-256 posortowanych wierszy „ścieżka skrót”): `018a924a216132dc9621608e5025a74b2739797ff7de72b59976e0c45c08d505`

## Słowa operatora (dosłownie)

| Kiedy | Pytanie oficera | Odpowiedź operatora |
|---|---|---|
| 2026-11-28 17:10 | PYT-065: który zestaw wymagań ZAK-01 zatwierdzasz — A (skrót zestawu 35353e9c) czy B (skrót zestawu 018a924a)? | „65b zatwierdzam wymagania ZAK-01 018a924a” |

Pełna wiadomość i pytanie są w rejestrze pytań repozytorium procesu (`m1981/iso-29110-5-1`, `interpretations/rejestry/pytania.md`, PYT-065).

## Co operator przyjął razem z podpisem

Wypisane w pytaniu przed podpisem: limit 40 znaków i zakaz powtórzonych nazw bez względu na wielkość liter; wybór „Zacznij od pustej listy” także przy błędzie odczytu (REQ-009); „wersja nieznana” bez napisu kandydata, gdy brakuje pliku wersji (REQ-008); sprawdzenie tylko automatyczne dla REQ-006, REQ-007 i REQ-009; 9 wymagań przy wskaźniku budżetu „do 6” dla REL-0.1.

## Odstępstwa od modelu

1. Brak podpisanego tagu (założenie Z4): podpisem są słowa operatora przytoczone wyżej; skrót zestawu padł w odpowiedzi.
2. Rekord napisał autor wymagań, nie mechanizm; zapisy przeglądów commitował autor.
3. Weryfikatora uruchamiał autor na stałe polecenie operatora (PYT-058), nie CI.

## Kolejka (nie weszło do zatwierdzonej treści)

Uwagi U-15 (REQ-003) i U-16 (REQ-008) z przeglądu nr 03 oraz uwagi „do wiadomości operatora” O-03, O-04, O-10, O-11, O-12. Lista: repozytorium procesu, `interpretations/rejestry/obserwacje-procesu.md`.
