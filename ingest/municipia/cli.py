"""CLI minima de la canonada d'ingesta.

Us:
    python -m municipia.cli resum
"""

from __future__ import annotations

import sys
from collections import Counter

from .directori import carrega_directori


def resum() -> int:
    meta, municipis = carrega_directori()
    comarques = Counter(m.comarca for m in municipis)
    poblacio = sum(m.poblacio or 0 for m in municipis)

    print(f"Font: {meta['nom']} ({meta['organisme']})")
    print(f"Descarregat: {meta['descarregat']}")
    print(f"Municipis: {len(municipis)}")
    print(f"Comarques: {len(comarques)}")
    print(f"Poblacio: {poblacio:,}".replace(",", "."))
    print()
    print("Comarques amb mes municipis:")
    for nom, total in comarques.most_common(5):
        print(f"  {nom}: {total}")
    print()
    print("Municipis amb mes poblacio:")
    for municipi in sorted(municipis, key=lambda m: m.poblacio or 0, reverse=True)[:5]:
        print(f"  {municipi.nom} ({municipi.ine}): {municipi.poblacio:,}".replace(",", "."))
    return 0


def main() -> int:
    if len(sys.argv) < 2 or sys.argv[1] != "resum":
        print(__doc__)
        return 2
    return resum()


if __name__ == "__main__":
    raise SystemExit(main())
