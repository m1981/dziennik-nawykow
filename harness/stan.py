#!/usr/bin/env python3
"""Mechanizm harnessu, szkielet v0: skróty treści, kontrole mechaniczne i stany wyliczane z plików.

Użycie:
  python3 harness/stan.py            tabela stanów; kod wyjścia 1, gdy kontrola mechaniczna nie przechodzi
  python3 harness/stan.py --zglos ZAK-01   tabela skrótów do zlecenia weryfikacji wymagań funkcji
  python3 harness/stan.py --slad ZAK-01    ślad w przód: wymagania funkcji i to, co na nie wskazuje
  python3 harness/stan.py --skad ZAK-01/GS-02   ślad wstecz: od obiektu do celu
  python3 harness/stan.py --wplyw REQ-003  wszystko, co wskazuje ten obiekt bezpośrednio albo pośrednio
  python3 harness/stan.py --katalog DIR    praca na innym katalogu (testy reguł)

Nikt nie wpisuje stanu ręcznie. Stan wynika z treści pliku (skrót SHA-256 całego pliku), z zapisów
przeglądów i z rekordów bramek. Zmiana treści po przeglądzie albo po podpisie cofa stan sama.
Ślad: wskazanie jest zapisane raz, w obiekcie podrzędnym (funkcja → cel w planie, wymaganie → funkcja,
główna ścieżka → wymagania). Kierunek w przód, wstecz i wpływ zmiany wylicza ten plik; nikt ich nie zapisuje.
Zakres v0: PLAN i REQ. Czego v0 nie sprawdza: podpisanego tagu (Z4), tożsamości zapisującego (Z1, Z3),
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

    # --- PLAN
    plan_ok, funkcje = False, {}
    if not os.path.exists(p("plan", "PLAN.md")):
        bledy.append("PLAN: brak plan/PLAN.md")
    else:
        s_plan = skrot(p("plan", "PLAN.md"))
        st, uw = "wstępny", ""
        if os.path.exists(p("plan", "BRAMKA-1.md")):
            podpisane = re.findall(RE_SKROT, tekst(p("plan", "BRAMKA-1.md")))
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
        if os.path.exists(os.path.join(kf, "BRAMKA-2.md")):
            podpisane = {sk for _, sk, _ in wiersze_skrotow(tekst(os.path.join(kf, "BRAMKA-2.md")))}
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
    return obiekty, bledy, funkcje


def slad(katalog, obiekty):
    """Wskazania zapisane w plikach: lista (obiekt podrzędny, źródło), opisy węzłów i błędy wskazań."""
    p = lambda *x: os.path.join(katalog, *x)
    wezly, wsk, bledy = {}, [], []
    stany = {i: (st, sk) for i, f2, sk, st, uw in obiekty}
    if os.path.exists(p("plan", "PLAN.md")):
        t = tekst(p("plan", "PLAN.md"))
        for m in re.finditer(r"^\|\s*(CEL-\d+)\s*\|", t, flags=re.M):
            wezly[m.group(1)] = "cel"
        for m in re.finditer(r"^\|\s*(ZAK-\w+)\s*\|\s*(\w+)\s*\|[^|]*\|\s*([^|]*?)\s*\|\s*$", t, flags=re.M):
            wezly[m.group(1)] = m.group(2)
            if m.group(2) == "funkcja":
                cele = re.findall(r"CEL-\d+", m.group(3))
                if len(cele) != 1:
                    bledy.append(f"{m.group(1)}: funkcja wskazuje {len(cele)} celów, ma wskazywać dokładnie jeden (N21)")
                wsk += [(m.group(1), c) for c in cele]
    for i, f2, sk, st, uw in obiekty:
        if i.startswith("REQ-"):
            wezly[i] = f"wymaganie, {st}, {sk[:8]}"
            wsk.append((i, f2))
    kat_wym = p("wymagania")
    for fn in sorted(os.listdir(kat_wym)) if os.path.isdir(kat_wym) else []:
        sc = os.path.join(kat_wym, fn, "SCIEZKI.md")
        if not os.path.exists(sc):
            continue
        st = stany.get(f"ścieżki {fn}", ("", ""))[0]
        for m in re.finditer(r"^\|\s*(GS-\d+)\s*\|.*\|\s*([^|]*?)\s*\|\s*$", tekst(sc), flags=re.M):
            gs = f"{fn}/{m.group(1)}"  # identyfikator ścieżki jest jednoznaczny w funkcji
            if gs in wezly:
                bledy.append(f"{gs}: identyfikator ścieżki występuje dwa razy")
            wezly[gs] = f"główna ścieżka, {st}"
            wsk += [(gs, r) for r in re.findall(r"REQ-\d{3}", m.group(2))]
            if not re.findall(r"REQ-\d{3}", m.group(2)):
                bledy.append(f"{gs}: ścieżka nie wskazuje żadnego wymagania (sierota)")
    for a, b in wsk:
        if b not in wezly:
            bledy.append(f"{a}: wskazuje {b}, którego nie ma (wskazanie donikąd)")
    return wezly, wsk, bledy


def w_gore(i, wsk, poziom=0, widziane=None):
    """Łańcuch od obiektu do celu: lista (poziom, identyfikator)."""
    widziane = widziane if widziane is not None else set()
    out = [(poziom, i)]
    for a, b in wsk:
        if a == i and (a, b) not in widziane:
            widziane.add((a, b))
            out += w_gore(b, wsk, poziom + 1, widziane)
    return out


def w_dol(i, wsk):
    """Wszystko, co wskazuje obiekt bezpośrednio albo pośrednio, w kolejności odkrycia."""
    out, kolejka = [], [i]
    while kolejka:
        x = kolejka.pop(0)
        for a, b in wsk:
            if b == x and a not in out:
                out.append(a)
                kolejka.append(a)
    return out


def pisz_slad(fn, obiekty, wezly, wsk):
    cele = [b for a, b in wsk if a == fn]
    plan = [o for o in obiekty if o[0] == "PLAN"]
    print(f"Ślad funkcji {fn} (w przód). Wyliczony z plików; nikt go nie zapisuje.\n")
    print(f"Cel: {', '.join(cele) or 'brak'} ← funkcja {fn}" + (f" (plan {plan[0][3]}, {plan[0][2][:8]})" if plan else ""))
    print("\n| Wymaganie | Skrót | Stan | Główne ścieżki | Architektura | Projekt | Przypadki testowe | Commity | Wynik |\n|---|---|---|---|---|---|---|---|---|")
    req = [o for o in obiekty if o[1] == fn and o[0].startswith("REQ-")]
    poza = []
    for i, f2, sk, st, uw in req:
        gs = sorted(a.split("/")[1] for a, b in wsk if b == i and "/GS-" in a)
        if not gs:
            poza.append(i)
        print(f"| {i} | {sk[:8]} | {st} | {', '.join(gs) or 'poza ścieżkami'} | — | — | — | — | — |")
    print("\n„—” — mechanizm v0 nie czyta jeszcze tego typu obiektu.")
    print(f"\nPoza głównymi ścieżkami (widoczne, nie jest błędem): {', '.join(poza) or 'brak'}.")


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
    wezly, wsk, bledy_sladu = slad(katalog, obiekty)
    bledy += bledy_sladu
    opis = lambda i: f"{i} ({wezly.get(i, 'nie ma takiego obiektu')})"
    if "--slad" in a:
        pisz_slad(a[a.index("--slad") + 1], obiekty, wezly, wsk)
    elif "--skad" in a:
        i = a[a.index("--skad") + 1]
        if i not in wezly:
            bledy.append(f"--skad: nie ma obiektu {i}")
        print(f"Ślad wstecz od {i}: każda linia wskazuje linię wciętą pod nią.\n")
        for poziom, x in w_gore(i, wsk):
            print("  " * poziom + ("→ " if poziom else "") + opis(x))
    elif "--wplyw" in a:
        i = a[a.index("--wplyw") + 1]
        if i not in wezly:
            bledy.append(f"--wplyw: nie ma obiektu {i}")
        lista = w_dol(i, wsk)
        print(f"Wpływ zmiany {opis(i)}. Obiekty, które wskazują go bezpośrednio albo pośrednio: {len(lista)}.\n")
        for x in lista:
            print(f"- {opis(x)}")
    elif "--zglos" in a:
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
