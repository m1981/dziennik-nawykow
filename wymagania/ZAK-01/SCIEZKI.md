# Główne ścieżki funkcji ZAK-01 (lista nawyków)

Ścieżki przechodzi operator ręcznie na własnym telefonie w bramce 4, a CI automatycznie na obu platformach (plan, rozdz. 5, kryteria 4 i 5).

| ID | Ścieżka | Kroki | Wymagania |
|---|---|---|---|
| GS-01 | Pierwsze użycie | Otwieram adres aplikacji. Dodaję „Czytanie”, potem „Spacer”. Widzę oba nawyki w kolejności dodania. | REQ-001 |
| GS-02 | Porządkowanie listy | Stan po GS-01. Zmieniam „Spacer” na „Spacer wieczorem”. Próbuję dodać „czytanie” i widzę komunikat, że taki nawyk już jest. Dodaję „Woda” i usuwam ją z potwierdzeniem. Widzę „Czytanie”, „Spacer wieczorem”. | REQ-001, REQ-002, REQ-003, REQ-004 |
| GS-03 | Powrót do aplikacji | Stan po GS-02, zwykłe (nie prywatne) okno. Zamykam kartę i przeglądarkę. Otwieram przeglądarkę i wchodzę pod adres aplikacji. Widzę „Czytanie”, „Spacer wieczorem”. | REQ-005 |
| GS-04 | Która to wersja | Otwieram adres podglądu. Na dole ekranu listy widzę „wersja” i „paczka”; porównuję znaki z raportem gotowości. Widzę napis „kandydat — nie wydanie”. | REQ-008 |

Ścieżki nie dotykają REQ-006, REQ-007 ani REQ-009: wszystkie trzy mają sprawdzenie tylko automatyczne.

W CI ścieżce GS-04 odpowiada test z REQ-008, punkt 3, dla pliku wersji kandydata.
