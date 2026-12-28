#!/usr/bin/env python3
"""Mechanizm harnessu, szkielet v0: skróty treści, kontrole mechaniczne i stany wyliczane z plików.

Użycie:
  python3 harness/stan.py            tabela stanów; kod wyjścia 1, gdy kontrola mechaniczna nie przechodzi
  python3 harness/stan.py --zglos ZAK-01   tabela skrótów do zlecenia weryfikacji wymagań funkcji
  python3 harness/stan.py --katalog DIR    praca na innym katalogu (testy reguł)

Nikt nie wpisuje stanu ręcznie. Stan wynika z treści pliku (skrót SHA-256 całego pliku), z zapisów
przeglądów i z rekordów bramek. Zmiana treści po przeglądzie albo po podpisie cofa stan sama.
Zakres v0: PLAN, REQ i ARCH (tylko zgodność z rekordem bramki 2a). Czego v0 nie sprawdza: podpisanego tagu (Z4), tożsamości zapisującego (Z1, Z3),
anulowania wymagań. Te braki są opisane w HARNESS.md.
"""
import hashlib
import os
import re
import sys

RE_SKROT = r"[0-9a-f]{64}"


def skrot(sciezka):
    with open(sciezka, "rb") as f:
        return hashlib.sha256(f.read()).hexdigest()


def skrot_zestawu(wiersze):
    """Jeden skrót dla całego zestawu: operator podaje go w bramce zamiast listy skrótów."""
    return hashlib.sha256(("\n".join(sorted(wiersze)) + "\n").encode("utf-8")).hexdigest()


def tekst(sciezka):
    with open(sciezka, encoding="utf-8") as f:
        return f.read()


def wiersze_skrotow(t):
    """Wiersze tabeli: | ścieżka | skrót | [wynik] | → lista (ścieżka, skrót, wynik albo None)."""
    out = []
    for m in re.finditer(r"^\|\s*`?([^|`]+?)`?\s*\|\s*`?(" + RE_SKROT + r")`?\s*\|(?:\s*([^|]*?)\s*\|)?\s*$", t, flags=re.M):
        out.append((m.group(1).strip(), m.group(2), (m.group(3) or "").strip().lower() or None))
    return out


def stan(katalog):
    bledy, obiekty = [], []
    p = lambda *x: os.path.join(katalog, *x)

    def zgoda(*x):
        """Treść rekordu bramki, ale tylko gdy zapisuje zgodę. Sam skrót nie wystarcza: rekord odmowy też go podaje."""
        if not os.path.exists(p(*x)):
            return None
        t = tekst(p(*x))
        if re.search(r"^\|\s*Przejście\s*\|[^|\n]*→\s*zatwierdzon[^|\n]*\|", t, flags=re.M):
            return t
        bledy.append(f"{x[-1]}: rekord nie zapisuje zgody (wiersz „Przejście” ze strzałką do „zatwierdzony”)")
        return None

    # --- PLAN
    plan_ok, funkcje = False, {}
    if not os.path.exists(p("plan", "PLAN.md")):
        bledy.append("PLAN: brak plan/PLAN.md")
    else:
        s_plan = skrot(p("plan", "PLAN.md"))
        st, uw = "wstępny", ""
        rekord = zgoda("plan", "BRAMKA-1.md")
        if rekord:
            podpisane = re.findall(RE_SKROT, rekord)
            if s_plan in podpisane:
                st, plan_ok = "zatwierdzony", True
            else:
                uw = "rekord bramki 1 dotyczy innej treści: plan zmieniony po podpisie"
                bledy.append("PLAN: treść planu ma inny skrót niż zapisany w rekordzie bramki 1 (N3, N11)")
        obiekty.append(("PLAN", "plan", s_plan, st, uw))
        for m in re.finditer(r"^\|\s*(ZAK-\w+)\s*\|\s*(\w+)\s*\|", tekst(p("plan", "PLAN.md")), flags=re.M):
            funkcje[m.group(1)] = m.group(2)

    # --- REQ, funkcja po funkcji
    widziane = {}
    kat_wym = p("wymagania")
    for fn in sorted(os.listdir(kat_wym)) if os.path.isdir(kat_wym) else []:
        kf = os.path.join(kat_wym, fn)
        if not os.path.isdir(kf):
            continue
        zweryfikowane, odrzucone = {}, set()
        kp = os.path.join(kf, "przeglady")
        for zp in sorted(os.listdir(kp)) if os.path.isdir(kp) else []:
            for sc, sk, wynik in wiersze_skrotow(tekst(os.path.join(kp, zp))):
                if wynik == "zweryfikowane":
                    zweryfikowane[sk] = zp
                elif wynik == "odrzucone":
                    odrzucone.add(sk)
        podpisane = set()
        rekord = zgoda("wymagania", fn, "BRAMKA-2.md")
        if rekord:
            podpisane = {sk for _, sk, _ in wiersze_skrotow(rekord)}
        pliki = sorted(f for f in os.listdir(kf) if re.fullmatch(r"REQ-\d{3}\.md", f))
        biezace = {}
        for f in pliki:
            rid, sc = f[:-3], os.path.join(kf, f)
            t, sk = tekst(sc), skrot(sc)
            biezace[rid] = sk
            ok = True
            if rid in widziane:
                bledy.append(f"{rid}: identyfikator występuje dwa razy ({widziane[rid]} i {fn})"); ok = False
            widziane[rid] = fn
            if not re.match(r"# " + rid + r"\b", t):
                bledy.append(f"{rid}: pierwsza linia pliku nie zaczyna się od „# {rid}”"); ok = False
            m = re.search(r"^- Funkcja:\s*(ZAK-\w+)\s*$", t, flags=re.M)
            if not m:
                bledy.append(f"{rid}: brak linii „- Funkcja: ZAK-…”"); ok = False
            elif m.group(1) != fn:
                bledy.append(f"{rid}: wskazuje funkcję {m.group(1)}, a leży w katalogu {fn}"); ok = False
            elif funkcje.get(fn) != "funkcja":
                bledy.append(f"{rid}: funkcji {fn} nie ma w planie jako funkcji"); ok = False
            elif not plan_ok:
                bledy.append(f"{rid}: wskazuje funkcję z planu, który nie jest zatwierdzony"); ok = False
            for sekcja in ("Treść", "Warunek sprawdzenia"):
                ms = re.search(r"^## " + sekcja + r"\s*\n(.*?)(?=^## |\Z)", t, flags=re.M | re.S)
                if not ms or not ms.group(1).strip():
                    bledy.append(f"{rid}: brak albo pusta sekcja „{sekcja}”"); ok = False
            if sk in odrzucone:
                bledy.append(f"{rid}: ta treść została już odrzucona w przeglądzie i nie może być zgłoszona ponownie (Z3)"); ok = False
            st, uw = "proponowane", ""
            if not ok:
                uw = "kontrola mechaniczna nie przechodzi"
            elif sk in zweryfikowane:
                st, uw = "zweryfikowane", zweryfikowane[sk]
            elif any(True for _ in zweryfikowane):
                uw = "brak przeglądu tej treści (nowa albo zmieniona po przeglądzie)"
            obiekty.append((rid, fn, sk, st, uw))
        # bramka 2: podpis obejmuje dokładnie zbiór bieżących wymagań funkcji i listę głównych ścieżek
        if podpisane:
            sc_sc = os.path.join(kf, "SCIEZKI.md")
            wymagane = set(biezace.values()) | ({skrot(sc_sc)} if os.path.exists(sc_sc) else set())
            if podpisane != wymagane:
                bledy.append(f"{fn}: rekord bramki 2 nie obejmuje dokładnie bieżących wymagań i listy ścieżek (N24): "
                             f"brakuje {len(wymagane - podpisane)}, nadmiarowych {len(podpisane - wymagane)}")
            elif not all(sk in zweryfikowane for sk in biezace.values()):
                bledy.append(f"{fn}: rekord bramki 2 obejmuje wymaganie, które nie jest zweryfikowane")
            else:
                obiekty = [(i, f2, sk, "w baseline" if f2 == fn and i.startswith("REQ-") else st, "podpis: BRAMKA-2.md" if f2 == fn and i.startswith("REQ-") else uw)
                           for (i, f2, sk, st, uw) in obiekty]
        sc_sc = os.path.join(kf, "SCIEZKI.md")
        if pliki and not os.path.exists(sc_sc):
            bledy.append(f"{fn}: brak listy głównych ścieżek (SCIEZKI.md); plan wymaga co najmniej jednej na funkcję")
        elif os.path.exists(sc_sc):
            sk = skrot(sc_sc)
            st = "w baseline" if podpisane and sk in podpisane and not any(b.startswith(fn + ":") for b in bledy) else ("zweryfikowane" if sk in zweryfikowane else "proponowane")
            obiekty.append((f"ścieżki {fn}", fn, sk, st, zweryfikowane.get(sk, "")))

    # --- ARCH: jeden plik na funkcję, rekord bramki 2a podaje skrót zatwierdzonej treści
    ka = p("architektura")
    podpisane = set(re.findall(RE_SKROT, zgoda("architektura", "BRAMKA-2a.md") or ""))
    for f in sorted(os.listdir(ka)) if os.path.isdir(ka) else []:
        if re.fullmatch(r"ARCH-\d{3}\.md", f):
            sk = skrot(os.path.join(ka, f))
            zgodna = sk in podpisane
            if podpisane and not zgodna:
                bledy.append(f"{f[:-3]}: treść ma inny skrót niż w rekordzie bramki 2a")
            obiekty.append((f[:-3], "architektura", sk, "zatwierdzona" if zgodna else "wstępna", "podpis: BRAMKA-2a.md" if zgodna else ""))
    return obiekty, bledy, funkcje


def postep(obiekty, funkcje):
    """Postęp funkcji (N20), wersja v0: ile wymagań funkcji jest w baseline. Stany dalsze dojdą z kodem."""
    out = []
    for fn, typ in funkcje.items():
        if typ != "funkcja":
            continue
        req = [o for o in obiekty if o[1] == fn and o[0].startswith("REQ-")]
        out.append((fn, len(req), sum(1 for o in req if o[3] == "w baseline")))
    return out


def main():
    a = sys.argv[1:]
    katalog = a[a.index("--katalog") + 1] if "--katalog" in a else os.path.join(os.path.dirname(os.path.abspath(__file__)), "..")
    obiekty, bledy, funkcje = stan(katalog)
    if "--zglos" in a:
        fn = a[a.index("--zglos") + 1]
        print(f"Zgłoszenie do weryfikacji: wymagania funkcji {fn}\n\n| Plik | SHA-256 |\n|---|---|")
        for i, f2, sk, st, uw in obiekty:
            if f2 == fn:
                plik = f"wymagania/{fn}/SCIEZKI.md" if i.startswith("ścieżki") else f"wymagania/{fn}/{i}.md"
                print(f"| `{plik}` | `{sk}` |")
        wiersze = sorted(f"{'wymagania/' + fn + '/SCIEZKI.md' if i.startswith('ścieżki') else 'wymagania/' + fn + '/' + i + '.md'} {sk}" for i, f2, sk, st, uw in obiekty if f2 == fn)
        print(f"\nSkrót zestawu (SHA-256 posortowanych wierszy „ścieżka skrót”): `{skrot_zestawu(wiersze)}`")
        sp = [o for o in obiekty if o[0] == "PLAN"]
        if sp:
            print(f"\nPlan (obiekt powiązany): `{sp[0][2]}`, stan: {sp[0][3]}")
    else:
        print("| Obiekt | Funkcja | Skrót | Stan | Uwagi |\n|---|---|---|---|---|")
        for i, f2, sk, st, uw in obiekty:
            print(f"| {i} | {f2} | {sk[:8]} | {st} | {uw} |")
        print("\n| Funkcja | Wymagań | W baseline |\n|---|---|---|")
        for fn, n, b in postep(obiekty, funkcje):
            print(f"| {fn} | {n} | {b} |")
    if bledy:
        print("\nKONTROLE MECHANICZNE NIE PRZECHODZĄ:\n- " + "\n- ".join(bledy))
        sys.exit(1)
    print("\nKontrole mechaniczne: przechodzą.")


if __name__ == "__main__":
    main()
