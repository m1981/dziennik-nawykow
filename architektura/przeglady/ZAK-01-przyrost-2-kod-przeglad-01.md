# Przegląd kodu i testów: ZAK-01, przyrost 2 „dodawanie nawyków i zapis listy”, nr 1

**Wynik: zweryfikowane.** Uwag „blokuje”: 0. „Do poprawy”: 6. „Do wiadomości operatora”: 5.

- Zakres: `git diff f9646c9..8d94bc2`, gałąź `zak-01/lista`; paczka `7584293e…` złożona przeze mnie z commita 8d94bc2.
- Wymagania: REQ-001, REQ-002, REQ-005 (bez zmiany nazwy i usuwania), REQ-008 punkt 3, z REQ-007 i REQ-009 komunikat i ochrona danych.
- Przeczytane w całości: wymagania, `SCIEZKI.md`, ARCH-001, plan rozdz. 5–7, `HARNESS.md`, `wyglad/ZAK-01/Main` i `Nieczytelne`, wszystkie pliki z różnicy.

## Co uruchomiono

| Co | Wynik |
|---|---|
| testy logiki (kopia, 8d94bc2) | 52 z 52, pokrycie linii 100% |
| mutacje StrykerJS (kopia) | 97,89%; 3 ocalałe nie zmieniają zachowania |
| testy strony, Chromium (kopia) | 34 z 34 |
| CI, przebieg 52275891154, Chromium i WebKit | 68 z 68. To commit 92316d5, ale paczka ma ten sam skrót, a różnica to dwa pliki instrukcji. Dla samego 8d94bc2 przebiegu nie ma. |
| 26 uszkodzeń kodu, po jednym, każde z testami logiki i strony w Chromium | 17 wykrytych, 9 przeszło niezauważonych |
| własne próby w Chromium: składanie znaków, ikony, przewijanie, dwa dotknięcia, powrót, wolna sieć, powiększony tekst, zamknięcie całej przeglądarki | wyniki niżej |

## Zgodność i dane

- **Wymagania.** Każde zdanie objęte przyrostem ma kod i test. Wyjątek: zachowanie w trakcie składania znaków (D-3).
- **Dodatki spoza wymagań i architektury:** przesuwanie strony po dodaniu (D-2) i `enterkeyhint`. Drugi jest nieszkodliwy.
- **Utrata danych: nie znalazłem kolejności, po której zapisany nawyk ginie.** Sprawdzone: dwie karty, powrót w środku wpisywania (tekst i kursor zostają), powrót tuż po dodaniu, powrót po odmowie, nieczytelne dane przy dodawaniu i po powrocie, nieudany zapis, zamknięcie całej przeglądarki zaraz po dodaniu.
- **Ekran inny niż zapis:** jeden przypadek, D-5.
- **Wygląd** (zrzuty 390×844 obok makiety): zgodny z wariantem B. Kolory, czcionki, linia marginesu i pole są takie same. Wiersz ma 58 px zamiast 59, a stopka stoi 7 px wyżej. Brak „⋯” jest zapowiedziany.
- **Dostępność:** pole ma nazwę „Nowy nawyk”, a komunikat jest jego opisem i ma `role=alert`. Kontrast: tekst 13,7; blady 7,2; błąd 6,9; przycisk 8,3; ramka pola 3,9.

## Uszkodzenia

| Wykryte (17) | Niezauważone (9) |
|---|---|
| E1 nowa lista mimo nieudanego zapisu; E2 zgubione nieznane pola; E3 brak świeżego odczytu; E4 błąd odczytu jako pusta lista; E5 nawyk na początku; E6 „Ć” w dwóch zapisach; E7 wspólne miejsce zapisu; E8 `sessionStorage`; E9 pole czyszczone po odmowie; E10 pole nieczyszczone; E11 komunikat nie znika; E12 nazwa jako kod strony; E13 brak odświeżenia po powrocie; E14 powrót czyści pole; E20 brak `maxlength`; E24 pole widoczne przy nieczytelnych danych; E26 stały identyfikator | **E15** komunikat „Nie udało się odczytać…” zostaje nad poprawną listą; **E16** brak przesuwania strony; **E17** brak skracania w `input`; **E18** skracanie w trakcie składania; **E19** dodanie bez `ogranicz`; **E21** komunikat bez `role=alert` i powiązania z polem; **E22** to samo przy nieczytelnych danych; **E23** długa nazwa bez spacji wychodzi poza ekran; **E25** odczyt także przy ukrywaniu strony (nieszkodliwe) |

## Uwagi „do poprawy”

- **D-1. Przy tekście 200% w polu nie widać wpisywanej nazwy.** `strona/styl.css:10,13`. Odtworzenie: ekran 390 px, rozmiar tekstu 200% (albo powiększenie strony 200%), wpisz „Spacer wieczorem”. Pole ma 50 px szerokości, w tym 0 px na tekst; przy 150% zostają 53 px. Przy 320 px i 200% nagłówek wychodzi też poza ekran. Zmiana: `flex-wrap: wrap` w `form div`, `flex: 1 1 8rem` w `input`, `overflow-wrap: anywhere` w `h1`. Sprawdzone na kopii: 124 px na tekst przy 200%, wygląd przy 100% bez zmian.
- **D-2. Przesuwanie strony nie działa tam, gdzie jest potrzebne, a działa tam, gdzie przeszkadza.** `strona/js/ekran.js:17–25`.
  - Krótka lista i klawiatura: `window.scrollBy` nie ma czego przewinąć, więc każde dodanie spycha pole o 58 px. Odtworzenie w Chromium, z klawiaturą udawaną przez powiększenie ×2 (420 px widocznej wysokości): od 5. nawyku dodanego klawiszem Enter pole jest poza widocznym obszarem, aż do następnego znaku.
  - Powrót do strony: 30 nawyków, użytkownik na górze listy, w drugiej karcie doszły 3. Po powrocie strona sama przewija się o 174 px.
  - Zmiana: usunąć pomiar i `scrollBy` z `pokazListe`, a na końcu obsługi `submit` dodać `element('dodawanie').scrollIntoView({ block: 'nearest' })`. Sprawdzone na kopii: pole zostaje widoczne przy 8 dodaniach, powrót nie przewija, testy strony 34 z 34.
- **D-3. Enter w trakcie składania słowa ponad limit nie dodaje nawyku.** `strona/index.html:16`. Klawiatury Androida wpisują słowa przez składanie, a wtedy `maxlength` działa dopiero po zatwierdzeniu słowa. Odtworzenie w Chromium: 35 znaków, składane słowo 10 znaków, Enter. W polu jest 45 znaków, przeglądarka wstrzymuje formularz i zgłasza własny komunikat o długości; nawyku nie ma. REQ-002 mówi: bez komunikatu. Dotknięcie „Dodaj” działa, bo kończy składanie. Zmiana: `novalidate` w `<form>`. Sprawdzone na kopii: nawyk ma 40 znaków, komunikatu nie ma. Czy prawdziwa klawiatura Androida wysyła Enter przed zatwierdzeniem słowa, nie sprawdziłem.
- **D-4. Test ikon złożonych sugeruje więcej, niż widać na ekranie.** `testy/logika/lista.test.mjs`, „ikona złożona z kilku znaków też zostaje cała albo wcale”. Odtworzenie w Chromium: 38 znaków w polu i wpisana 🇵🇱 daje w polu i na liście „🇵”; tak samo 37 znaków i 👍🏽 daje „👍”. `maxlength` obcina wcześniej, więc `ogranicz` widzi już obcięty tekst. Reguła 9 architektury na to pozwala. Zmiana: test strony, który zapisuje to zachowanie, i nazwa testu mówiąca, że dotyczy samej funkcji.
- **D-5. Dwa nawyki wyglądają na liście tak samo.** `strona/styl.css:8`. Odtworzenie: dodaj „Spacer wieczorem”, potem to samo z dwiema spacjami w środku. Zapisane są dwie różne nazwy, a na ekranie widać dwie jednakowe. Zmiana: `white-space: pre-wrap` dla `li` (sprawdzone na kopii).
- **D-6. Brakuje testów dla E15, E16, E19, E21, E22 i E23.** Najważniejszy jest E15: ekran „nieczytelne”, dane naprawione, powrót do strony, komunikat znika. Reszta: pole widoczne po dodaniu; składanie ponad limit i Enter; rola i opis komunikatu; brak poziomego przewijania przy nazwie z 40 znaków bez spacji, także przy tekście 200%.

## Do wiadomości operatora

- **O-1.** Dwa razy Enter albo dwa szybkie dotknięcia „Dodaj” przy długiej liście: nawyk jest jeden, ale pod pustym polem pojawia się „Podaj nazwę nawyku”. Zgodne z REQ-002, punkt 1. Przy krótkiej liście drugie dotknięcie trafia w wiersz i nic nie robi.
- **O-2.** Bez `Intl.Segmenter` albo `crypto.randomUUID` przycisk „Dodaj” nic nie robi i nic nie mówi. Dotyczy starych przeglądarek, spoza PLT-A i PLT-B.
- **O-3. Pytanie, nie wada: adres z inną wielkością liter.** `nazwaMiejsca` daje to samo miejsce dla adresu z `index.html`, bez niego i z dopiskiem `?` lub `#`. Gdyby strony GitHuba otwierały też `/Dziennik-Nawykow/…` albo podwójny ukośnik bez przekierowania, lista byłaby tam pusta. Dokumentacja GitHuba o tym nie mówi, a połączenia z adresem podglądu nie miałem.
- **O-4.** Przy wolnej sieci do wczytania skryptów widać sam nagłówek. Gdy jeden skrypt nie dojdzie, tak zostaje, bez komunikatu; ponowne otwarcie pomaga. Podobne ograniczenie zna ARCH-001, rozdz. 8.
- **O-5. Na próbę na iPhonie:** 6 nawyków pod rząd klawiszem klawiatury (czy pole zostaje nad klawiaturą), tekst 200% w menu „aA”, zamknięcie Safari zaraz po dodaniu, adres z wielką literą (O-3).

## Co można usunąć

- Pomiar położenia i `pierwszyRaz` w `pokazListe`: zastępuje je jedna linia z D-2.
- Skracanie w `input` (`ekran.js:45–47`): w Chromium nigdy się nie wykonuje, bo przeglądarka sama skraca do 40. Po D-3 wystarcza `ogranicz` przy dodawaniu. Najpierw test składania w WebKit.

## Czego nie sprawdzono

- Prawdziwy telefon i klawiatura, Safari, VoiceOver i TalkBack. Klawiatura w D-2 i składanie w D-3 są symulowane w Chromium.
- WebKit poza wynikiem CI: żadnego uszkodzenia ani własnej próby nie uruchomiłem w WebKit.
- Adresy na stronach GitHuba (O-3) i powrót przyciskiem „wstecz” ze strony trzymanej w pamięci: przeglądarka w próbie wczytała stronę od nowa.

---

**Dopisek autora kodu, 2026-12-28.** D-1, D-2, D-3 i D-5 wprowadzone w brzmieniu z przeglądu, D-4 i D-6 jako testy autora testów: pięć z nich oblewało przed poprawką, potem przechodzą wszystkie. Drugiej rundy przeglądu nie było. Skracanie w `input` zostaje do próby składania znaków w WebKit. O-3 i O-5 idą do próby na iPhonie.
