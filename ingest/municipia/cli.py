"""CLI de la canonada d'ingesta.

Us:
    python -m municipia.cli resum
    python -m municipia.cli cataleg
    python -m municipia.cli estat 08017
    python -m municipia.cli sincronitza 08017 [--tipus actes-de-ple] [--limit 5] [--forca] [--reintenta]
    python -m municipia.cli pagines 08017 [--limit 5] [--forca]
    python -m municipia.cli neteja
"""

from __future__ import annotations

import json
import sys
from collections import Counter
from pathlib import Path

from . import aoc, cataleg, ingesta, portal
from .directori import carrega_directori

DADES = Path(__file__).resolve().parents[2] / "dades"


def resum() -> int:
    meta, municipis = carrega_directori()
    comarques = Counter(m.comarca for m in municipis)
    poblacio = sum(m.poblacio or 0 for m in municipis)
    print(f"Font: {meta['nom']} ({meta['organisme']})")
    print(f"Descarregat: {meta['descarregat']}")
    print(f"Municipis: {len(municipis)}")
    print(f"Comarques: {len(comarques)}")
    print(f"Poblacio: {poblacio:,}".replace(",", "."))
    return 0


def cataleg_cli() -> int:
    cat = cataleg.carrega()
    seccions = cataleg.seccions_amb_dades()
    tipus = {cataleg.tipus_de(d).id for s in seccions for d in s["datasets"] if cataleg.tipus_de(d)}
    print(f"Familes: {len(cat['familes'])}")
    print(f"Seccions: {len(cataleg.seccions())}")
    print(f"Seccions amb dataset obert: {len(seccions)}")
    print(f"Tipus de document: {len(tipus)}")
    print()
    for familia in cat["familes"]:
        print(f"{familia['nom']}")
        for bloc in familia["blocs"]:
            amb = [s for s in bloc["seccions"] if s.get("datasets")]
            print(f"  {bloc['nom']}: {len(amb)}/{len(bloc['seccions'])} amb dades")
    return 0


def estat(ine: str) -> int:
    mun = ingesta.municipi(ine)
    print(f"{mun['nom']} ({ine})")
    print()
    total_docs = total_pag = 0
    for seccio in cataleg.seccions_amb_dades():
        for dataset in seccio["datasets"]:
            tipus = cataleg.tipus_de(dataset)
            if tipus is None:
                continue
            desti = DADES / tipus.id / ingesta.slug(mun["nom"])
            index = desti / "_index.json"
            if not index.exists():
                estat_txt = "pendent"
                detall = ""
            else:
                dades = json.loads(index.read_text(encoding="utf-8"))
                resum = dades["resum"]
                if tipus.mode == "documents":
                    estat_txt = f"{resum['total']} docs"
                    detall = f"{resum['amb_text']} amb text"
                    total_docs += resum["total"]
                    total_pag += resum.get("pagines", 0)
                else:
                    estat_txt = f"{resum['total']} files"
                    detall = f"{resum['columnes']} columnes"
            print(f"  {tipus.id:22s} {estat_txt:12s} {detall}")
    print()
    print(f"Total documents: {total_docs} · pagines: {total_pag}")
    return 0


def sincronitza(
    ine: str, tipus: str | None, força: bool, limit: int | None, reintenta: bool
) -> int:
    resums = ingesta.sincronitza(
        ine, nomes_tipus=tipus, força=força, limit=limit, reintenta=reintenta
    )
    print()
    for nom, resum in resums.items():
        print(f"{nom:22s} {resum}")
    return 0


def pagines(ine: str, força: bool, limit: int | None) -> int:
    index = portal.sincronitza(ine, forca=força, limit=limit)
    resum = index["resum"]
    print(
        f"{index['municipi']['nom']} ({ine}): {resum['pagines_text']} pagines amb text "
        f"de {resum['pagines']}, {resum['documents_text']} documents transcrits de "
        f"{resum['documents']}, {resum['sense_text']} sense text, {resum['errors']} errors, "
        f"{resum['paraules']} paraules, {resum['pagines_pdf']} pagines de PDF"
    )
    for doc in index["documents"]:
        if doc["estat"] != "extret":
            print(f"  {doc['estat']:8s} {doc['titol'][:60]:60s} {doc.get('motiu', '')[:60]}")
    return 0


def main() -> int:
    args = sys.argv[1:]
    if not args:
        print(__doc__)
        return 2
    ordre, resta = args[0], args[1:]

    if ordre == "resum":
        return resum()
    if ordre == "cataleg":
        return cataleg_cli()
    if ordre == "neteja":
        print(f"{aoc.neteja_cache()} fitxers de cache esborrats.")
        return 0
    if ordre == "pagines" and resta:
        força = "--forca" in resta
        limit = int(resta[resta.index("--limit") + 1]) if "--limit" in resta else None
        return pagines(resta[0], força, limit)
    if ordre == "estat" and resta:
        return estat(resta[0])
    if ordre == "sincronitza" and resta:
        ine = resta[0]
        tipus = None
        limit = None
        força = False
        reintenta = False
        i = 1
        while i < len(resta):
            if resta[i] == "--tipus":
                tipus = resta[i + 1]
                i += 2
            elif resta[i] == "--limit":
                limit = int(resta[i + 1])
                i += 2
            elif resta[i] == "--forca":
                força = True
                i += 1
            elif resta[i] == "--reintenta":
                reintenta = True
                i += 1
            else:
                i += 1
        return sincronitza(ine, tipus, força, limit, reintenta)

    print(__doc__)
    return 2


if __name__ == "__main__":
    raise SystemExit(main())
