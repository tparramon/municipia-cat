"""Lectura del directori de municipis generat pel repositori."""

from __future__ import annotations

import json
from dataclasses import dataclass
from pathlib import Path

ARREL = Path(__file__).resolve().parents[2]
DIRECTORI = ARREL / "dades" / "municipis.json"


@dataclass(frozen=True)
class Municipi:
    ine: str
    nom: str
    comarca: str
    provincia: str
    poblacio: int | None
    web: str | None

    @classmethod
    def from_dict(cls, dades: dict) -> "Municipi":
        return cls(
            ine=dades["ine"],
            nom=dades["nom"],
            comarca=dades["comarca"],
            provincia=dades["provincia"],
            poblacio=dades.get("poblacio"),
            web=dades.get("web"),
        )


def carrega_directori(ruta: Path | None = None) -> tuple[dict, list[Municipi]]:
    """Retorna (meta, municipis). Falla si el fitxer no existeix."""

    cami = ruta or DIRECTORI
    contingut = json.loads(cami.read_text(encoding="utf-8"))
    municipis = [Municipi.from_dict(fila) for fila in contingut["municipis"]]
    return contingut["meta"], municipis
