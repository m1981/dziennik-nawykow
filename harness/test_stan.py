#!/usr/bin/env python3
"""Testy reguł mechanizmu (scenariusze jako testy). Uruchomienie: python3 -m unittest harness/test_stan.py

Każdy test buduje małe repozytorium w katalogu tymczasowym i sprawdza, jak mechanizm reaguje.
"""
import os
import sys
import tempfile
import unittest

sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
import stan as S  # noqa: E402

PLAN = "# Plan\n\n| ID | Cel | Miara |\n|---|---|---|\n| CEL-01 | Hipoteza | Miara |\n\n| ID | Typ | Funkcja | Cel |\n|---|---|---|---|\n| ZAK-01 | funkcja | Lista | CEL-01 |\n| ZAK-N1 | narzędzia | Szkielet | — |\n"
REQ = "# {id} — Tytuł\n\n- Funkcja: ZAK-01\n\n## Treść\n\n{tresc}\n\n## Warunek sprawdzenia\n\nWidać wynik na ekranie.\n"


class Repo:
    def __init__(self):
        self.d = tempfile.mkdtemp()
        self.pisz("plan/PLAN.md", PLAN)
        self.pisz("plan/BRAMKA-1.md", f"podpis: {self.skrot('plan/PLAN.md')}\n")

    def pisz(self, sc, t):
        p = os.path.join(self.d, sc)
        os.makedirs(os.path.dirname(p), exist_ok=True)
        with open(p, "w", encoding="utf-8") as f:
            f.write(t)

    def skrot(self, sc):
        return S.skrot(os.path.join(self.d, sc))

    def req(self, rid, tresc="Użytkownik dodaje nawyk."):
        self.pisz(f"wymagania/ZAK-01/{rid}.md", REQ.format(id=rid, tresc=tresc))

    def sciezki(self):
        self.pisz("wymagania/ZAK-01/SCIEZKI.md", "# Ścieżki\n\n- GS-01: dodaję nawyk\n")

    def przeglad(self, nr, wyniki):
        w = "".join(f"| `{sc}` | `{self.skrot(sc)}` | {wynik} |\n" for sc, wynik in wyniki.items())
        self.pisz(f"wymagania/ZAK-01/przeglady/PRZEGLAD-{nr:02d}.md", "| Plik | SHA-256 | Wynik |\n|---|---|---|\n" + w)

    def bramka2(self, pliki):
        w = "".join(f"| `{sc}` | `{self.skrot(sc)}` |\n" for sc in pliki)
        self.pisz("wymagania/ZAK-01/BRAMKA-2.md", "| Plik | SHA-256 |\n|---|---|\n" + w)

    def stan(self):
        ob, bledy, _ = S.stan(self.d)
        return {o[0]: o[3] for o in ob}, bledy

    def tabela_sciezek(self, wiersze):
        self.pisz("wymagania/ZAK-01/SCIEZKI.md", "| ID | Ścieżka | Kroki | Wymagania |\n|---|---|---|---|\n" + "".join(f"| {g} | n | k | {w} |\n" for g, w in wiersze))

    def slad(self):
        ob, _, _ = S.stan(self.d)
        return S.slad(self.d, ob)


R1, R2, SC = "wymagania/ZAK-01/REQ-001.md", "wymagania/ZAK-01/REQ-002.md", "wymagania/ZAK-01/SCIEZKI.md"


class Reguly(unittest.TestCase):
    def test_sciezka_pozytywna(self):
        r = Repo(); r.req("REQ-001"); r.req("REQ-002", "Użytkownik usuwa nawyk."); r.sciezki()
        st, bl = r.stan()
        self.assertEqual((st["REQ-001"], bl), ("proponowane", []))
        r.przeglad(1, {R1: "zweryfikowane", R2: "zweryfikowane", SC: "zweryfikowane"})
        self.assertEqual(r.stan()[0]["REQ-002"], "zweryfikowane")
        r.bramka2([R1, R2, SC])
        st, bl = r.stan()
        self.assertEqual((st["REQ-001"], st["REQ-002"], st["ścieżki ZAK-01"], bl), ("w baseline", "w baseline", "w baseline", []))

    def test_zmiana_po_przegladzie_cofa_stan(self):
        r = Repo(); r.req("REQ-001"); r.sciezki()
        r.przeglad(1, {R1: "zweryfikowane", SC: "zweryfikowane"})
        r.req("REQ-001", "Zmieniona treść.")
        self.assertEqual(r.stan()[0]["REQ-001"], "proponowane")

    def test_zmiana_po_podpisie_jest_bledem(self):
        r = Repo(); r.req("REQ-001"); r.sciezki()
        r.przeglad(1, {R1: "zweryfikowane", SC: "zweryfikowane"}); r.bramka2([R1, SC])
        r.req("REQ-001", "Zmieniona po podpisie.")
        st, bl = r.stan()
        self.assertNotEqual(st["REQ-001"], "w baseline")
        self.assertTrue(any("rekord bramki 2" in b for b in bl))

    def test_podpis_nie_obejmuje_wszystkich_wymagan(self):
        r = Repo(); r.req("REQ-001"); r.req("REQ-002", "Drugie."); r.sciezki()
        r.przeglad(1, {R1: "zweryfikowane", R2: "zweryfikowane", SC: "zweryfikowane"}); r.bramka2([R1, SC])
        st, bl = r.stan()
        self.assertEqual(st["REQ-001"], "zweryfikowane")
        self.assertTrue(any("N24" in b for b in bl))

    def test_podpis_niezweryfikowanego(self):
        r = Repo(); r.req("REQ-001"); r.sciezki(); r.bramka2([R1, SC])
        st, bl = r.stan()
        self.assertEqual(st["REQ-001"], "proponowane")
        self.assertTrue(any("nie jest zweryfikowane" in b for b in bl))

    def test_odrzucona_tresc_nie_wraca(self):
        r = Repo(); r.req("REQ-001"); r.sciezki()
        r.przeglad(1, {R1: "odrzucone", SC: "zweryfikowane"})
        self.assertTrue(any("Z3" in b for b in r.stan()[1]))
        r.req("REQ-001", "Poprawiona treść."); r.przeglad(2, {R1: "zweryfikowane"})
        st, bl = r.stan()
        self.assertEqual((st["REQ-001"], bl), ("zweryfikowane", []))

    def test_brak_warunku_sprawdzenia(self):
        r = Repo(); r.sciezki()
        r.pisz(R1, "# REQ-001 — Tytuł\n\n- Funkcja: ZAK-01\n\n## Treść\n\nCoś.\n\n## Warunek sprawdzenia\n\n")
        self.assertTrue(any("Warunek sprawdzenia" in b for b in r.stan()[1]))

    def test_funkcja_spoza_planu_i_narzedzia(self):
        r = Repo()
        r.pisz("wymagania/ZAK-N1/REQ-001.md", REQ.format(id="REQ-001", tresc="x").replace("ZAK-01", "ZAK-N1"))
        r.pisz("wymagania/ZAK-N1/SCIEZKI.md", "x")
        self.assertTrue(any("nie ma w planie jako funkcji" in b for b in r.stan()[1]))

    def test_plan_zmieniony_po_bramce_1(self):
        r = Repo(); r.req("REQ-001"); r.sciezki()
        r.pisz("plan/PLAN.md", PLAN + "\ndopisek po podpisie\n")
        st, bl = r.stan()
        self.assertEqual(st["PLAN"], "wstępny")
        self.assertTrue(any("N3" in b for b in bl) and any("nie jest zatwierdzony" in b for b in bl))

    def test_brak_listy_sciezek(self):
        r = Repo(); r.req("REQ-001")
        self.assertTrue(any("SCIEZKI.md" in b for b in r.stan()[1]))


class Slad(unittest.TestCase):
    """Ślad dwukierunkowy: wskazanie zapisane raz, oba kierunki wyliczone z tych samych wskazań."""

    def repo(self):
        r = Repo(); r.req("REQ-001"); r.req("REQ-002", "Drugie."); r.req("REQ-003", "Trzecie.")
        r.tabela_sciezek([("GS-01", "REQ-001"), ("GS-02", "REQ-001, REQ-002")])
        return r

    def test_oba_kierunki_z_tych_samych_wskazan(self):
        wezly, wsk, bl = self.repo().slad()
        self.assertEqual(bl, [])
        for a, b in wsk:  # każde wskazanie widać od dołu i od góry
            self.assertIn(b, [x for _, x in S.w_gore(a, wsk)])
            self.assertIn(a, S.w_dol(b, wsk))
        self.assertEqual([x for _, x in S.w_gore("ZAK-01/GS-01", wsk)], ["ZAK-01/GS-01", "REQ-001", "ZAK-01", "CEL-01"])
        self.assertEqual(sorted(S.w_dol("REQ-001", wsk)), ["ZAK-01/GS-01", "ZAK-01/GS-02"])
        self.assertEqual(sorted(S.w_dol("CEL-01", wsk)), ["REQ-001", "REQ-002", "REQ-003", "ZAK-01", "ZAK-01/GS-01", "ZAK-01/GS-02"])

    def test_wymaganie_poza_sciezkami_to_dziura_nie_blad(self):
        wezly, wsk, bl = self.repo().slad()
        self.assertEqual((S.w_dol("REQ-003", wsk), bl), ([], []))

    def test_wskazanie_donikad(self):
        r = self.repo(); r.tabela_sciezek([("GS-01", "REQ-001, REQ-777")])
        self.assertTrue(any("REQ-777" in b and "donikąd" in b for b in r.slad()[2]))

    def test_sciezka_bez_wymagania(self):
        r = self.repo(); r.tabela_sciezek([("GS-01", "—")])
        self.assertTrue(any("sierota" in b for b in r.slad()[2]))

    def test_funkcja_bez_celu_albo_z_nieistniejacym(self):
        r = self.repo()
        r.pisz("plan/PLAN.md", PLAN.replace("| Lista | CEL-01 |", "| Lista | — |"))
        self.assertTrue(any("N21" in b for b in r.slad()[2]))
        r.pisz("plan/PLAN.md", PLAN.replace("| Lista | CEL-01 |", "| Lista | CEL-09 |"))
        self.assertTrue(any("CEL-09" in b and "donikąd" in b for b in r.slad()[2]))


if __name__ == "__main__":
    unittest.main()
