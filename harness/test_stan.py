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

PLAN = "# Plan\n\n| ID | Typ | Funkcja | Cel |\n|---|---|---|---|\n| ZAK-01 | funkcja | Lista | CEL-01 |\n| ZAK-N1 | narzędzia | Szkielet | — |\n"
REQ = "# {id} — Tytuł\n\n- Funkcja: ZAK-01\n\n## Treść\n\n{tresc}\n\n## Warunek sprawdzenia\n\nWidać wynik na ekranie.\n"
ZGODA = "| Przejście | zweryfikowany → zatwierdzony |\n"


class Repo:
    def __init__(self):
        self.d = tempfile.mkdtemp()
        self.pisz("plan/PLAN.md", PLAN)
        self.pisz("plan/BRAMKA-1.md", ZGODA + f"podpis: {self.skrot('plan/PLAN.md')}\n")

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
        self.pisz("wymagania/ZAK-01/BRAMKA-2.md", ZGODA + "\n| Plik | SHA-256 |\n|---|---|\n" + w)

    def stan(self):
        ob, bledy, _ = S.stan(self.d)
        return {o[0]: o[3] for o in ob}, bledy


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


    def test_architektura_zmieniona_po_bramce_2a(self):
        r = Repo()
        self.assertNotIn("ARCH-001", r.stan()[0])
        r.pisz("architektura/ARCH-001.md", "# ARCH-001\n")
        self.assertEqual((r.stan()[0]["ARCH-001"], r.stan()[1]), ("wstępna", []))
        r.pisz("architektura/BRAMKA-2a.md", ZGODA + f"| Skrót | `{r.skrot('architektura/ARCH-001.md')}` |\n")
        self.assertEqual((r.stan()[0]["ARCH-001"], r.stan()[1]), ("zatwierdzona", []))
        r.pisz("architektura/ARCH-001.md", "# ARCH-001\n\ndopisek po podpisie\n")
        st, bl = r.stan()
        self.assertEqual(st["ARCH-001"], "wstępna")
        self.assertTrue(any("bramki 2a" in b for b in bl))


    def test_rekord_bez_zgody_niczego_nie_zatwierdza(self):
        """Sam skrót w rekordzie to nie zgoda: rekord odmowy też go podaje (audyt słownika, 2026-12-28)."""
        for zapis in ("| Przejście | zweryfikowany → odrzucony |\n", "Operator: „nie”.\n", "| Przejście | zatwierdzony → wstępny |\n"):
            r = Repo()
            r.req("REQ-001"); r.sciezki()
            r.przeglad(1, {"wymagania/ZAK-01/REQ-001.md": "zweryfikowane", "wymagania/ZAK-01/SCIEZKI.md": "zweryfikowane"})
            r.bramka2(["wymagania/ZAK-01/REQ-001.md", "wymagania/ZAK-01/SCIEZKI.md"])
            r.pisz("architektura/ARCH-001.md", "# ARCH-001\n")
            r.pisz("architektura/BRAMKA-2a.md", ZGODA + f"`{r.skrot('architektura/ARCH-001.md')}`\n")
            st, bl = r.stan()
            self.assertEqual((st["PLAN"], st["REQ-001"], st["ARCH-001"], bl), ("zatwierdzony", "w baseline", "zatwierdzona", []))
            for plik, obiekt in (("architektura/BRAMKA-2a.md", "ARCH-001"), ("wymagania/ZAK-01/BRAMKA-2.md", "REQ-001"), ("plan/BRAMKA-1.md", "PLAN")):
                with open(os.path.join(r.d, plik), encoding="utf-8") as f:
                    r.pisz(plik, f.read().replace(ZGODA, zapis))
                st, bl = r.stan()
                self.assertNotIn(st[obiekt], ("zatwierdzony", "zatwierdzona", "w baseline"), (obiekt, zapis))
                self.assertTrue(any(os.path.basename(plik) in b for b in bl), (plik, bl))


if __name__ == "__main__":
    unittest.main()
